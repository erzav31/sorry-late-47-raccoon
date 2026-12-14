import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Sorry I'm late: I spent 47 minutes helping my neighbor find her lost cat, then learned the pet she'd fed for six years was a raccoon.";

let target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry, "utf8");
} catch {
  target = "output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry, "utf8");
}
console.log(entry);
