// The Worst Pizza Topping — make.fun bounty entry.
// Writes a single funny line pitching a terrible pizza topping to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const toppingName = "Gas Station Sushi Pizza";
const pitch =
  `Try our new ${toppingName}: raw fish on warm cheese, sold at 2 a.m. from a cooler with no plug — your stomach will remember it longer than your wedding day.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, pitch, "utf8");
