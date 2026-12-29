[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/stfu-onad/reverselines-20261229-2202/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/stfu-onad/reverselines-20261229-2202/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

# Reverse the lines of a file, byte for byte

Node 22 program (`main.ts`) that writes a text file's lines in reverse
order. Only LF ends a line; every other byte (CR, BOM, NUL, blanks,
combining marks) stays inside its line exactly as it was, because the
work is done on raw bytes with no text decoding. A trailing LF
terminates the last line without adding an empty one, a last line with
no LF gains one, and an empty input produces an empty output.

Grader mode (no argument): reads the only `.in` file in
`MAKEFUN_INPUT_DIR` (else `/input`) and writes `<id>.out` in
`MAKEFUN_OUTPUT_DIR` (else `/output`) with `writeFileSync`.
Brief mode: `node main.ts <input-file>` writes the result to stdout.

Method: one scan collects every line's start offset, then lines are
copied back to front into a single preallocated buffer — linear time,
one write, comfortable at 1,000,000 lines / 10,000,000 bytes.
