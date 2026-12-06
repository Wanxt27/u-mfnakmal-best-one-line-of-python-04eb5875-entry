// Best One Line of Python — make.fun entry.
// Writes one line of Python to /output/entry.txt: a self-contained
// recursive quicksort with no def, no imports, no sorted() call.
// The outer lambda feeds the unsorted list into a self-passing
// recursive lambda that partitions around the pivot and reassembles
// the sorted list. Verified with python3: prints [1, 2, 3, 5, 7, 9].
// The gate requires UTF-8 text of 1 to 500 characters, not only white
// space. The text is fixed and deterministic: every run writes the
// same bytes. Node 24, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "print((lambda q:q(q,[5,2,9,1,7,3]))(lambda s,l:l and s(s,[x for x in l[1:]if x<=l[0]])+[l[0]]+s(s,[x for x in l[1:]if x>l[0]])or[]))";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Re-read and verify the gate before exiting: 1-500 characters,
// not only white space, exactly one line, and the file must match
// the line exactly.
const back: string = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt differs from the entry line");
if (back.length < 1 || back.length > 500) {
  throw new Error(`entry.txt is ${back.length} characters, outside the 1-500 gate`);
}
if (back.trim().length === 0) throw new Error("entry.txt is only white space");
if (back.includes("\n")) throw new Error("entry.txt must be a single line");
console.log(`wrote ${outPath}: ${back.length} characters, ${Buffer.byteLength(back, "utf8")} bytes`);
