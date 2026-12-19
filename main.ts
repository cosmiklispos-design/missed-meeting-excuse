import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "Sorry, my calendar reminded me, my phone reminded me, and I confidently told both of them later.";

const outputDir: string = "/output";
const outputPath: string = `${outputDir}/entry.txt`;

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

writeFileSync(outputPath, line, "utf8");
console.log(line);
