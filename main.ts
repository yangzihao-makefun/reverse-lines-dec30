// Reverse the lines of a UTF-8 text file, writing to stdout.
// The input path is the first command-line argument. A final
// newline in the input terminates the last line rather than
// starting an extra empty one, so it is dropped before the
// split; carriage returns stay inside their lines untouched,
// and an empty input produces empty output.

import { readFileSync } from "node:fs";

const text = readFileSync(process.argv[2], "utf8");

if (text !== "") {
  const body = text.endsWith("\n") ? text.slice(0, -1) : text;
  const lines = body.split("\n");
  lines.reverse();
  process.stdout.write(lines.join("\n") + "\n");
}

// Revision: checked the edges by hand - a single line stays a
// single line, a trailing blank line becomes a leading blank
// line, and no final newline in still means one newline out.
