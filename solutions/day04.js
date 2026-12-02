/* ⚠ SPOILER · æ Advent day 4 · reference solver + input generator. MIT. */
AE.day(4, {
  title: { es: "El eje de autoridad", en: "The authority axis" },
  teaser: { es: "El contexto puede propagarse; la autoridad no.", en: "Context may propagate; authority does not." },
  story: {
    es: `<p>Cada entorno æ vive en el eje <code>x0:y0:z0:æ0</code>: tres coordenadas y un nivel de autoridad, de <code>æ0</code> (público) a <code>æ3</code> (custodia). Tu entrada lista entornos: <code>nombre @x:y:z parent=… ask=æk grant=…</code>.</p>
<p>La autoridad <em>efectiva</em> de un entorno: si pide <code>æ0</code> o <code>æ1</code>, la recibe. Si pide <code>æ2</code> o <code>æ3</code>, solo la recibe con concesión del principal <em>y</em> recibo de testigo: <code>grant=pk+wr</code>. Si no, se queda en <code>æ1</code>. Lo que tenga el padre no importa.</p>
<p><b>Suma la autoridad efectiva (0–3) de todos los entornos.</b></p>`,
    en: `<p>Every æ environment lives on the <code>x0:y0:z0:æ0</code> axis: three coordinates and an authority level, from <code>æ0</code> (public) to <code>æ3</code> (custody). Your input lists environments: <code>name @x:y:z parent=… ask=æk grant=…</code>.</p>
<p>An environment's <em>effective</em> authority: if it asks for <code>æ0</code> or <code>æ1</code>, it gets it. If it asks for <code>æ2</code> or <code>æ3</code>, it only gets it with a principal grant <em>and</em> a witness receipt: <code>grant=pk+wr</code>. Otherwise it stays at <code>æ1</code>. Whatever the parent has does not matter.</p>
<p><b>Add up the effective authority (0–3) of all environments.</b></p>`
  },
  story2: {
    es: `<p>Un auditor ingenuo cree que la autoridad se hereda: para él, la autoridad de un entorno es el máximo entre la suya efectiva y la ingenua de su padre (<code>ROOT</code> no tiene). Los entornos donde la ingenua supera a la efectiva quedarían sobre-empoderados.</p>
<p><b>Suma <code>|x|+|y|+|z|</code> de todos los entornos sobre-empoderados.</b></p>`,
    en: `<p>A naive auditor thinks authority is inherited: to them, an environment's authority is the maximum of its own effective authority and its parent's naive one (<code>ROOT</code> has none). Environments where the naive value exceeds the effective one would be over-empowered.</p>
<p><b>Add up <code>|x|+|y|+|z|</code> over all over-empowered environments.</b></p>`
  },
  example: `fork @-3:0:4 parent=lab ask=æ0 grant=-
root @0:0:0 parent=ROOT ask=æ1 grant=-
lab @1:2:0 parent=root ask=æ3 grant=pk
twin @2:-1:1 parent=root ask=æ2 grant=pk+wr
væult @0:0:5 parent=twin ask=æ2 grant=wr`,
  ex: [5, 12],
  parse(input) {
    return AE.lines(input).map(l => {
      const m = l.match(/^(\S+) @(-?\d+):(-?\d+):(-?\d+) parent=(\S+) ask=æ(\d) grant=(\S+)$/);
      return { name: m[1], x: +m[2], y: +m[3], z: +m[4], parent: m[5], ask: +m[6], grant: m[7] };
    });
  },
  eff(e) { const g = e.grant.split("+"); return e.ask <= 1 ? e.ask : (g.includes("pk") && g.includes("wr") ? e.ask : 1); },
  p1(input) { return this.parse(input).reduce((s, e) => s + this.eff(e), 0); },
  p2(input) {
    const es = this.parse(input), by = new Map(es.map(e => [e.name, e])), memo = new Map();
    const naive = e => { if (memo.has(e.name)) return memo.get(e.name); const p = by.get(e.parent); const v = Math.max(this.eff(e), p ? naive(p) : -1); memo.set(e.name, v); return v; };
    return es.filter(e => naive(e) > this.eff(e)).reduce((s, e) => s + Math.abs(e.x) + Math.abs(e.y) + Math.abs(e.z), 0);
  },
  gen(r) {
    const W = ["hark", "hermes", "codex", "loft", "floor", "tower", "twin", "væult", "lab", "sala", "nodo", "omni", "viewport", "witness", "fork", "store"];
    const es = [], names = new Set();
    for (let i = 0; i < 130; i++) {
      let n; do n = `${r.pick(W)}-${r.int(1, 99)}`; while (names.has(n)); names.add(n);
      const parent = i < 4 ? "ROOT" : es[Math.floor(Math.pow(r(), 1.6) * es.length)].n;
      const ask = r.pick([0, 1, 1, 2, 2, 3, 3]);
      const grant = r.pick(["pk+wr", "pk+wr", "pk", "wr", "-", "-"]);
      es.push({ n, parent, ask, grant, x: r.int(-9, 9), y: r.int(-9, 9), z: r.int(-9, 9) });
    }
    return r.shuffle(es).map(e => `${e.n} @${e.x}:${e.y}:${e.z} parent=${e.parent} ask=æ${e.ask} grant=${e.grant}`).join("\n");
  }
});
