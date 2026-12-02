import { writeFileSync, mkdirSync } from "node:fs";

// One line that sells sunscreen to a vampire: the vampire is named,
// the sunscreen is named, and the twist flips the debt — after six
// centuries of hiding, dawn is the one that owes the vampire brunch.
const ENTRY =
  "Vampire, you've dodged the sun for six hundred years — one coat of SPF 100 sunscreen and dawn owes you brunch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
