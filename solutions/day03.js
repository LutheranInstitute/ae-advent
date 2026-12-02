/* ⚠ SPOILER · æ Advent day 3 · reference solver + input generator. MIT. */
AE.day(3, {
  title: { es: "El Evidence Bus", en: "The Evidence Bus" },
  teaser: { es: "Recibos SHA-256 encadenados desde GENESIS. Alguien tocó uno.", en: "SHA-256 receipts chained from GENESIS. Someone touched one." },
  story: {
    es: `<p>Evidence ≠ Authority: los recibos informan, la persona decide. El <b>Evidence Bus</b> guarda recibos encadenados. Cada línea es <code>rID prev=… hash=… body=…</code>.</p>
<p>Un recibo es <em>íntegro</em> si su <code>hash</code> es igual a los primeros 16 caracteres hexadecimales de <code>SHA-256(prev + "|" + body)</code> (texto UTF-8; <code>body</code> es todo lo que sigue a <code>body=</code>).</p>
<p><b>¿Cuántos recibos son íntegros?</b></p>`,
    en: `<p>Evidence ≠ Authority: receipts inform, the human decides. The <b>Evidence Bus</b> keeps chained receipts. Each line is <code>rID prev=… hash=… body=…</code>.</p>
<p>A receipt is <em>intact</em> if its <code>hash</code> equals the first 16 hex characters of <code>SHA-256(prev + "|" + body)</code> (UTF-8 text; <code>body</code> is everything after <code>body=</code>).</p>
<p><b>How many receipts are intact?</b></p>`
  },
  story2: {
    es: `<p>Las líneas están desordenadas. La cadena empieza en <code>GENESIS</code>: el primer eslabón es el recibo cuyo <code>prev</code> es igual a los primeros 16 hex de <code>SHA-256("GENESIS")</code>. El siguiente es el recibo cuyo <code>prev</code> es el <code>hash</code> del actual, y así. Recorre la cadena mientras cada recibo sea íntegro; detente en el primero que no lo sea (no cuenta) o cuando no haya sucesor.</p>
<p><b>Suma los ID de los recibos verificados de la cadena.</b></p>`,
    en: `<p>The lines are shuffled. The chain starts at <code>GENESIS</code>: the first link is the receipt whose <code>prev</code> equals the first 16 hex of <code>SHA-256("GENESIS")</code>. The next is the receipt whose <code>prev</code> is the current one's <code>hash</code>, and so on. Walk the chain while each receipt is intact; stop at the first one that isn't (it doesn't count) or when there is no successor.</p>
<p><b>Add up the IDs of the verified receipts in the chain.</b></p>`
  },
  h(prev, body) { return AE.sha256(prev + "|" + body).slice(0, 16); },
  get example() {
    const g = AE.sha256("GENESIS").slice(0, 16), h = this.h.bind(this);
    const b7 = "🛬 hark arrive æl.net", b3 = "🦞 hermes molt cli.llc", b9 = "📟 codex witness #OSW", b4 = "📖 hark archive æææ.com", b5 = "🧶 hark persist L://";
    const h7 = h(g, b7), h3 = h(h7, b3), h9 = h(h3, b9), h4 = h(h9, b4), p5 = "0123456789abcdef", h5 = h(p5, b5);
    return [`r3 prev=${h7} hash=${h3} body=${b3}`, `r5 prev=${p5} hash=${h5} body=${b5}`,
      `r9 prev=${h3} hash=${h9} body=📟 codex witness #0SW`, `r7 prev=${g} hash=${h7} body=${b7}`,
      `r4 prev=${h9} hash=${h4} body=${b4}`].join("\n");
  },
  ex: [4, 10],
  parse(input) {
    return AE.lines(input).map(l => {
      const m = l.match(/^r(\d+) prev=([0-9a-f]+) hash=([0-9a-f]+) body=(.*)$/);
      return { id: +m[1], prev: m[2], hash: m[3], body: m[4] };
    });
  },
  ok(x) { return this.h(x.prev, x.body) === x.hash; },
  p1(input) { return this.parse(input).filter(x => this.ok(x)).length; },
  p2(input) {
    const rs = this.parse(input), by = new Map(rs.map(x => [x.prev, x]));
    let cur = AE.sha256("GENESIS").slice(0, 16), sum = 0, seen = new Set();
    for (;;) { const x = by.get(cur); if (!x || seen.has(x) || !this.ok(x)) return sum; seen.add(x); sum += x.id; cur = x.hash; }
  },
  gen(r) {
    const G = ["🛬 arrive", "💧 instantiate", "🦞 molt", "🧶 persist", "🗳️ evaluate", "🔐 authorize", "📟 witness", "📖 archive"];
    const agents = ["hark", "hermes", "codex", "wætz", "asimov"], nodes = AE.NODES.map(n => n.name);
    const body = () => { const [g, v] = r.pick(G).split(" "); return `${g} ${r.pick(agents)} ${v} ${r.pick(nodes)} #${r.int(1, 9999)}`; };
    const ids = r.shuffle(Array.from({ length: 998 }, (_, i) => i + 1));
    let cur = AE.sha256("GENESIS").slice(0, 16); const out = []; const N = 140, bad = r.int(45, 120);
    for (let i = 0; i < N; i++) {
      const b = body(), hh = this.h(cur, b);
      out.push(`r${ids[i]} prev=${cur} hash=${hh} body=${i === bad ? b.replace(/#(\d+)$/, (_, d) => "#" + (+d + r.int(1, 9))) : b}`);
      cur = hh;
    }
    for (let i = 0; i < 30; i++) {
      const p = r.hex(16), b = body(); let hh = this.h(p, b); if (r.chance(0.4)) hh = r.hex(16);
      out.push(`r${ids[N + i]} prev=${p} hash=${hh} body=${b}`);
    }
    return r.shuffle(out).join("\n");
  }
});
