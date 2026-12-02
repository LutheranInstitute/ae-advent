#!/usr/bin/env node
/* æ Advent · test: every day's worked examples + 3 seeds, both parts. node solutions/test.js */
const AE = require("./load.js"), crypto = require("crypto");
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.log("  ✗ " + m); } };
for (const s of ["", "abc", "GENESIS", "æ://🛩️", "x".repeat(200)]) ok(AE.sha256(s) === crypto.createHash("sha256").update(s).digest("hex"), "sha256 " + s.slice(0, 8));
for (let n = 1; n <= 12; n++) {
  const D = AE.days[n], e = [D.p1(D.example), D.p2(D.example)];
  ok(e[0] === D.ex[0] && e[1] === D.ex[1], `day ${n} example ${e} ≠ ${D.ex}`);
  const row = [];
  for (const seed of ["yael", "osw-1517", "oso-1569"]) {
    const i1 = AE.input(n, seed), i2 = AE.input(n, seed);
    ok(i1 === i2, `day ${n} seed ${seed} not deterministic`);
    const a = [D.p1(i1), D.p2(i1)];
    ok(a.every(x => Number.isInteger(x) && x > 0), `day ${n} seed ${seed} answers ${a}`);
    row.push(`${seed}=${a.join("/")}`);
  }
  ok(AE.input(n, "a") !== AE.input(n, "b"), `day ${n} seeds collide`);
  console.log(`day ${String(n).padStart(2)} ex ${e.join("/")} ✓ · ` + row.join(" · "));
}
console.log(fail ? `${fail} FAILED` : "all ok"); process.exit(fail ? 1 : 0);
