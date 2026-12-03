import { mkdirSync, writeFileSync } from "node:fs";

// One Sentence, One Unpopular Truth — bangun pagi & produktivitas.
// Satu kalimat, brutally honest, di bawah 200 karakter.
const truth =
  "Waking up at 5 a.m. doesn't make you productive, it just gives you more hours to be tired and pretend you're busy.";

mkdirSync("/output", { recursive: true });
// Gate bounty: 1 kalimat, 1–200 karakter — validasi sebelum tulis.
if (truth.length < 1 || truth.length > 200) throw new Error(`truth length ${truth.length} outside 1-200`);
writeFileSync("/output/entry.txt", truth + "\n", "utf8");
