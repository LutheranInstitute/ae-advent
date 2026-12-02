#!/usr/bin/env node
/* ⚠ SPOILER · usage: node solutions/solve.js <day> <input.txt>
   or: node solutions/solve.js <day> --seed "<your seed>"   (prints your input's answers) */
const fs = require("fs"), AE = require("./load.js");
const [day, a, b] = process.argv.slice(2), D = AE.days[+day];
if (!D) { console.error("usage: node solutions/solve.js <1-12> <input.txt | --seed SEED>"); process.exit(1); }
const input = a === "--seed" ? AE.input(+day, b) : fs.readFileSync(a, "utf8");
console.log("part 1:", D.p1(input)); console.log("part 2:", D.p2(input));
