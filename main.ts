import { mkdirSync, writeFileSync } from "node:fs";

// One Sentence, One Unpopular Truth — bangun pagi & produktivitas.
// Satu kalimat, brutally honest, di bawah 200 karakter.
const truth =
  "Waking up at 5 a.m. doesn't make you productive, it just gives you more hours to be tired and pretend you're busy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", truth, "utf8");
