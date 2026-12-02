import { writeFileSync, mkdirSync } from "node:fs";

// One line that sells sunscreen to a vampire: the vampire is named,
// the sunscreen is named, and the twist flips the debt — after six
// centuries of hiding, dawn is the one that owes the vampire brunch.
const ENTRY =
  "Vampire, you've dodged the sun for six hundred years — one coat of SPF 100 sunscreen and dawn owes you brunch.";

// Guard the harness contract before writing: 1–199 characters, a single
// line, and no trailing newline (a trailing newline counts toward the 199).
const length = [...ENTRY].length;
if (length < 1 || length > 199) {
  throw new Error(`entry must be 1–199 characters, got ${length}`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line with no trailing newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
