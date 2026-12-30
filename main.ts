import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
// Every line ends with LF, so the split leaves one empty piece to drop.
const lines = text.split("\n");
lines.pop();
const swapped = lines.map((line) => {
  const chars = [...line]; // code points, so emoji stay whole
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const hold = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = hold;
  }
  return chars.join("");
});
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), swapped.join("\n") + "\n");
