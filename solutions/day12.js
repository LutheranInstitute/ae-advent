/* ⚠ SPOILER · æ Advent day 12 · reference solver + input generator. MIT. */
AE.day(12, {
  title: { es: "Muchos agentes. Un principal.", en: "Many agents. One principal." },
  teaser: { es: "Todas las rutas llegan al principal. Pero no antes del testigo.", en: "Every route reaches the principal. But not before the witness." },
  story: {
    es: `<p>Última noche. Los agentes están dispersos por la red y cada intención debe llegar al principal, <code>pc</code> (PrivateClient.ai). Tu entrada lista enlaces <code>A B costo</code>, que se recorren en ambos sentidos. Los agentes son los nodos que empiezan por <code>agent-</code>.</p>
<p><b>Suma, para cada agente, el costo de la ruta más barata hasta <code>pc</code>.</b></p>`,
    en: `<p>Last night. The agents are scattered across the network and every intent must reach the principal, <code>pc</code> (PrivateClient.ai). Your input lists links <code>A B cost</code>, usable in both directions. Agents are the nodes whose names start with <code>agent-</code>.</p>
<p><b>Add up, for every agent, the cost of the cheapest route to <code>pc</code>.</b></p>`
  },
  story2: {
    es: `<p>Evidence ≠ Authority, pero sin evidencia no hay autoridad: cada intención debe pasar primero por el nodo <code>witness</code> (📟) y solo después llegar a <code>pc</code>. En el tramo del agente al testigo está prohibido tocar <code>pc</code>.</p>
<p><b>Suma, para cada agente, el costo más barato agente → <code>witness</code> (sin pasar por <code>pc</code>) → <code>pc</code>.</b></p>`,
    en: `<p>Evidence ≠ Authority, but without evidence there is no authority: every intent must first pass the <code>witness</code> node (📟) and only then reach <code>pc</code>. On the leg from agent to witness, touching <code>pc</code> is forbidden.</p>
<p><b>Add up, for every agent, the cheapest cost agent → <code>witness</code> (without passing <code>pc</code>) → <code>pc</code>.</b></p>`
  },
  example: `agent-1 origin 2
agent-2 osw 3
origin pc 5
origin witness 1
osw witness 4
witness pc 2
osw pc 1`,
  ex: [9, 14],
  graph(input) { const G = new Map(), add = (a, b, w) => { if (!G.has(a)) G.set(a, []); G.get(a).push([b, w]); };
    for (const l of AE.lines(input)) { const [a, b, w] = l.split(/\s+/); add(a, b, +w); add(b, a, +w); } return G; },
  dij(G, src, ban) {
    const D = new Map([[src, 0]]), Q = [[0, src]], done = new Set();
    while (Q.length) { let bi = 0; for (let i = 1; i < Q.length; i++) if (Q[i][0] < Q[bi][0]) bi = i; const [d, u] = Q.splice(bi, 1)[0];
      if (done.has(u)) continue; done.add(u);
      for (const [v, w] of G.get(u) || []) { if (v === ban) continue; const nd = d + w; if (!D.has(v) || nd < D.get(v)) { D.set(v, nd); Q.push([nd, v]); } } }
    return D;
  },
  agents(G) { return [...G.keys()].filter(k => k.startsWith("agent-")); },
  p1(input) { const G = this.graph(input), D = this.dij(G, "pc"); return this.agents(G).reduce((s, a) => s + D.get(a), 0); },
  p2(input) { const G = this.graph(input), Dw = this.dij(G, "witness", "pc"), wp = this.dij(G, "witness").get("pc");
    return this.agents(G).reduce((s, a) => s + Dw.get(a) + wp, 0); },
  gen(r) {
    const nodes = ["origin", "aaa", "pc", "ael", "li", "cli", "teo", "osw", "witness"];
    for (let i = 1; i <= 40; i++) nodes.push("relay-" + String(i).padStart(2, "0"));
    const ag = r.shuffle(Array.from({ length: 99 }, (_, i) => i + 1)).slice(0, 30).map(i => "agent-" + i);
    const order = r.shuffle(nodes.slice()), edges = new Map(), E = (a, b, w) => { if (a === b) return; const k = [a, b].sort().join(" "); if (!edges.has(k)) edges.set(k, `${a} ${b} ${w}`); };
    for (let i = 1; i < order.length; i++) E(order[i], order[r.int(0, i - 1)], r.int(1, 20));
    for (let i = 0; i < 70; i++) E(r.pick(nodes), r.pick(nodes), r.int(1, 30));
    for (const a of ag) { E(a, r.pick(nodes.filter(n => n !== "pc" && n !== "witness")), r.int(1, 15)); if (r.chance(0.4)) E(a, r.pick(nodes), r.int(5, 25)); }
    const out = r.shuffle([...edges.values()]).join("\n");
    return Number.isFinite(this.p2(out)) && Number.isFinite(this.p1(out)) ? out : this.gen(r);
  }
});
