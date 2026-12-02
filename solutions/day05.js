/* ⚠ SPOILER · æ Advent day 5 · reference solver + input generator. MIT. */
AE.day(5, {
  title: { es: "Manifiestos æQR", en: "æQR manifests" },
  teaser: { es: "Ninguna capacidad sin procedencia.", en: "No capability without provenance." },
  story: {
    es: `<p>Un æQR no apunta a una página: resuelve a un <em>manifiesto</em> versionado con capacidades y procedencia. (En este acertijo los æQR son conceptuales, no escaneables.) Cada línea: <code>æQR:ID prov=… cap=a+b+…</code>.</p>
<p>Regla: <em>ninguna capacidad sin procedencia</em>. Un manifiesto con <code>prov=origin</code> declara sus capacidades y es válido. Cualquier otro es válido localmente si su <code>prov</code> existe y <em>todas</em> sus capacidades están en las capacidades de ese manifiesto.</p>
<p><b>¿Cuántos manifiestos son válidos localmente?</b></p>`,
    en: `<p>An æQR doesn't point to a page: it resolves to a versioned <em>manifest</em> with capabilities and provenance. (In this puzzle the æQRs are conceptual, not scannable.) Each line: <code>æQR:ID prov=… cap=a+b+…</code>.</p>
<p>Rule: <em>no capability without provenance</em>. A manifest with <code>prov=origin</code> declares its own capabilities and is valid. Any other is locally valid if its <code>prov</code> exists and <em>all</em> its capabilities are among that manifest's capabilities.</p>
<p><b>How many manifests are locally valid?</b></p>`
  },
  story2: {
    es: `<p>La procedencia es una cadena. Un manifiesto es <em>válido de verdad</em> si es válido localmente y su <code>prov</code> también es válido de verdad (o es <code>origin</code>).</p>
<p><b>Suma los ID de los manifiestos válidos de verdad.</b></p>`,
    en: `<p>Provenance is a chain. A manifest is <em>truly valid</em> if it is locally valid and its <code>prov</code> is also truly valid (or is <code>origin</code>).</p>
<p><b>Add up the IDs of the truly valid manifests.</b></p>`
  },
  example: `æQR:10 prov=origin cap=read+draft+receipt
æQR:20 prov=10 cap=read+receipt
æQR:30 prov=20 cap=read+draft
æQR:40 prov=30 cap=draft
æQR:50 prov=99 cap=read
æQR:60 prov=20 cap=receipt`,
  ex: [4, 90],
  parse(input) {
    return AE.lines(input).map(l => { const m = l.match(/^æQR:(\d+) prov=(\S+) cap=(\S+)$/); return { id: m[1], prov: m[2], cap: m[3].split("+") }; });
  },
  local(x, by) { if (x.prov === "origin") return true; const p = by.get(x.prov); return !!p && x.cap.every(c => p.cap.includes(c)); },
  p1(input) { const ms = this.parse(input), by = new Map(ms.map(x => [x.id, x])); return ms.filter(x => this.local(x, by)).length; },
  p2(input) {
    const ms = this.parse(input), by = new Map(ms.map(x => [x.id, x])), memo = new Map();
    const ok = (x, depth = 0) => {
      if (memo.has(x.id)) return memo.get(x.id); if (depth > 5000) return false;
      memo.set(x.id, false);
      const v = this.local(x, by) && (x.prov === "origin" || ok(by.get(x.prov), depth + 1));
      memo.set(x.id, v); return v;
    };
    return ms.filter(x => ok(x)).reduce((s, x) => s + +x.id, 0);
  },
  gen(r) {
    const CAPS = ["read", "draft", "receipt", "voice", "face", "publish", "pay", "fork", "witness", "translate"];
    const ids = r.shuffle(Array.from({ length: 9900 }, (_, i) => i + 100)), ms = [];
    for (let i = 0; i < 200; i++) {
      const id = String(ids[i]);
      if (i < 14) { ms.push({ id, prov: "origin", cap: r.shuffle(CAPS.slice()).slice(0, r.int(4, 8)) }); continue; }
      if (r.chance(0.04)) { ms.push({ id, prov: String(ids[9000 + i]), cap: [r.pick(CAPS)] }); continue; }
      const p = ms[Math.floor(Math.pow(r(), 0.7) * ms.length)];
      let cap = r.shuffle(p.cap.slice()).slice(0, r.int(1, p.cap.length));
      if (r.chance(0.13)) { const extra = CAPS.filter(c => !p.cap.includes(c)); if (extra.length) cap.push(r.pick(extra)); }
      ms.push({ id, prov: p.id, cap });
    }
    return r.shuffle(ms).map(x => `æQR:${x.id} prov=${x.prov} cap=${x.cap.join("+")}`).join("\n");
  }
});
