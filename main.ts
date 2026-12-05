import { mkdirSync, writeFileSync } from "node:fs";

// The Excuse You Blurt Out After Wiping Production
// One line, 140 characters or fewer. The joke: the safety net (the replica)
// is the trap — replicas copy the deletes too. Spoken voice, twist at the end.
const LINE =
  "Relax — the replica has a copy. Wait... replicas copy deletes too, don't they?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
