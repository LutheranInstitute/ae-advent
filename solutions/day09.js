/* ⚠ SPOILER · æ Advent day 9 · reference solver + input generator. MIT. */
AE.day(9, {
  title: { es: "cli entra, llc sale", en: "cli in, llc out" },
  teaser: { es: "¿cli:// o Cli.llc://? Depende de si ya es LLC.", en: "cli:// or Cli.llc://? It depends on whether it's an LLC yet." },
  story: {
    es: `<p>La regla de direcciones de Yæl: <code>Cli.llc://nombre</code> solo cuando la entidad <em>ya es</em> una LLC; si no, simplemente <code>cli://nombre</code>. El esquema muestra el estado de formación.</p>
<p>Tu entrada es una bitácora, una acción por línea: <code>form N</code> (la entidad N empieza, como cli), <code>llc N</code> (la formación terminó: N es LLC) y <code>ref DIRECCIÓN</code>. Una <code>ref</code> es correcta si la entidad existe en ese momento y el esquema coincide con su estado. Hay líneas que todavía no entiendes: ignóralas.</p>
<p><b>¿Cuántas referencias son correctas?</b></p>`,
    en: `<p>Yæl's address rule: <code>Cli.llc://name</code> only once the entity <em>is</em> an LLC; otherwise simply <code>cli://name</code>. The scheme shows formation status.</p>
<p>Your input is a log, one action per line: <code>form N</code> (entity N starts, as cli), <code>llc N</code> (formation finished: N is an LLC) and <code>ref ADDRESS</code>. A <code>ref</code> is correct if the entity exists at that moment and the scheme matches its status. There are lines you don't understand yet: ignore them.</p>
<p><b>How many references are correct?</b></p>`
  },
  story2: {
    es: `<p>Las líneas misteriosas (una extensión de este acertijo): <code>rename A B</code> — la entidad A pasa a llamarse B con su mismo estado, y A deja de existir. <code>dissolve N</code> — N deja de ser LLC (sigue existiendo como cli).</p>
<p><b>Con todas las reglas, suma los números de línea (desde 1) de las referencias <em>incorrectas</em>.</b></p>`,
    en: `<p>The mystery lines (an extension made for this puzzle): <code>rename A B</code> — entity A is now called B with the same status, and A no longer exists. <code>dissolve N</code> — N stops being an LLC (it still exists as cli).</p>
<p><b>With all the rules, add up the line numbers (from 1) of the <em>incorrect</em> references.</b></p>`
  },
  example: `form wætz
ref cli://wætz
ref Cli.llc://wætz
llc wætz
ref Cli.llc://wætz
rename wætz waetz
ref Cli.llc://wætz
ref Cli.llc://waetz
dissolve waetz
ref cli://waetz
ref cli://hans`,
  ex: [3, 21],
  run(input, full) {
    const st = new Map(); let ok = 0, badSum = 0;
    String(input).replace(/\r/g, "").split("\n").forEach((raw, i) => {
      const l = raw.trim(); if (!l) return; const [op, a, b] = l.split(/\s+/);
      if (op === "form") st.set(a, "cli");
      else if (op === "llc") { if (st.has(a)) st.set(a, "llc"); }
      else if (op === "rename" && full) { if (st.has(a)) { st.set(b, st.get(a)); st.delete(a); } }
      else if (op === "dissolve" && full) { if (st.has(a)) st.set(a, "cli"); }
      else if (op === "ref") {
        const m = a.match(/^(cli|Cli\.llc):\/\/(.+)$/); const good = !!m && st.has(m[2]) && (m[1] === "cli" ? "cli" : "llc") === st.get(m[2]);
        if (good) ok++; else badSum += i + 1;
      }
    });
    return full ? badSum : ok;
  },
  p1(input) { return this.run(input, false); },
  p2(input) { return this.run(input, true); },
  gen(r) {
    const N = ["wætz", "hans", "enzo", "luxar", "neuromitosis", "doola", "molt", "faro", "nodo", "quetzal", "sala", "oso", "aesimov", "hermes", "codex", "torre", "loft", "miel", "jet", "voca"];
    const st = new Map(), out = [], all = [];
    const fresh = () => { let n; do n = `${r.pick(N)}${r.chance(0.5) ? "-" + r.int(1, 99) : ""}`; while (all.includes(n)); all.push(n); return n; };
    for (let i = 0; i < 320; i++) {
      const k = r(), live = [...st.keys()];
      if (k < 0.12 || !live.length) { const n = fresh(); st.set(n, "cli"); out.push(`form ${n}`); }
      else if (k < 0.2) { const n = r.pick(live); st.set(n, "llc"); out.push(`llc ${n}`); }
      else if (k < 0.24) { const n = r.pick(live), m = fresh(); st.set(m, st.get(n)); st.delete(n); out.push(`rename ${n} ${m}`); }
      else if (k < 0.27) { const n = r.pick(live); st.set(n, "cli"); out.push(`dissolve ${n}`); }
      else {
        const n = r.chance(0.9) ? r.pick(live) : r.pick(all), s = st.get(n);
        const right = s === "llc" ? "Cli.llc" : "cli", wrong = s === "llc" ? "cli" : "Cli.llc";
        out.push(`ref ${r.chance(0.72) ? right : wrong}://${n}`);
      }
    }
    return out.join("\n");
  }
});
