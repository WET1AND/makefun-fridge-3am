// One image: the inside of a fridge at 3 a.m., leftovers holding a meeting.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const image = readFileSync(new URL("./image.jpg", import.meta.url));
if (image.length > 1048576) throw new Error("image too large: " + image.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
console.log("wrote", image.length, "bytes to /output/entry.png");
