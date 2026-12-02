/* ⚠ SPOILER · æ Advent day 1 · reference solver + input generator. MIT. */
AE.day(1, {
  title: { es: "Despegue en x0:y0:z0:æ0", en: "Takeoff at x0:y0:z0:æ0" },
  teaser: { es: "Un jet, ocho portales y una noche que se acerca.", en: "One jet, eight gates and a night closing in." },
  story: {
    es: `<p>El jet <b>Private Client</b> de ORIGIN despega desde <code>x0:y0:z0:æ0</code>. Cada portal que cruza es un nodo de la red æ: <code>æææ.com</code>, <code>PrivateClient.ai</code>, <code>æl.net</code>, <code>L:// Institute</code>, <code>cli.llc</code>, <code>Teología LATAM</code>, <code>#OSW</code>.</p>
<p>La caja negra guardó tu bitácora: una línea por portal, con el nombre del nodo y la distancia <code>d</code> (en centésimas del radio) entre el jet y el centro del portal. Con <code>d &lt; 35</code> el paso es <em>perfecto</em> (3 puntos); con <code>35 ≤ d &lt; 100</code> es un acierto (1 punto); con <code>d ≥ 100</code> fallaste (0 puntos). El nombre del nodo es todo lo que va antes del último espacio.</p>
<p><b>¿Cuántos puntos suma tu bitácora?</b></p>`,
    en: `<p>ORIGIN's <b>Private Client</b> jet takes off from <code>x0:y0:z0:æ0</code>. Every gate it flies through is a node of the æ network: <code>æææ.com</code>, <code>PrivateClient.ai</code>, <code>æl.net</code>, <code>L:// Institute</code>, <code>cli.llc</code>, <code>Teología LATAM</code>, <code>#OSW</code>.</p>
<p>The black box kept your flight log: one line per gate, with the node's name and the distance <code>d</code> (in hundredths of the radius) between the jet and the gate's centre. With <code>d &lt; 35</code> the pass is <em>perfect</em> (3 points); with <code>35 ≤ d &lt; 100</code> it's a hit (1 point); with <code>d ≥ 100</code> you missed (0 points). The node's name is everything before the last space.</p>
<p><b>How many points does your log add up to?</b></p>`
  },
  story2: {
    es: `<p>La luz se agota. Empiezas con <code>100</code> de luz. Antes de cada portal pierdes <code>7</code>. Luego: perfecto <code>+24</code>, acierto <code>+16</code>, fallo <code>−18</code>. La luz nunca pasa de <code>100</code> (se recorta después de cada portal). Si tras un portal la luz queda en <code>0</code> o menos, <em>cae la noche</em>.</p>
<p><b>¿En qué línea de la bitácora (contando desde 1) cae la noche?</b></p>`,
    en: `<p>The light runs out. You start with <code>100</code> light. Before each gate you lose <code>7</code>. Then: perfect <code>+24</code>, hit <code>+16</code>, miss <code>−18</code>. Light never goes above <code>100</code> (it is capped after each gate). If after a gate the light is at <code>0</code> or below, <em>night falls</em>.</p>
<p><b>On which line of the log (counting from 1) does night fall?</b></p>`
  },
  example: `x0:y0:z0:æ0 3
æææ.com 20
PrivateClient.ai 120
æl.net 99
cli.llc 150
#OSW 35
Teología LATAM 101
L:// Institute 140
#OSW 133
æææ.com 0
cli.llc 100`,
  ex: [11, 9],
  gen(r) {
    const names = AE.NODES.map(n => n.name);
    for (;;) {
      const out = [];
      for (let i = 0; i < 300; i++) {
        const pMiss = 0.08 + 0.5 * i / 300;
        const d = r.chance(pMiss) ? r.int(100, 160) : (r.chance(0.35) ? r.int(0, 34) : r.int(35, 99));
        out.push(r.pick(names) + " " + d);
      }
      const s = out.join("\n");
      if (this.p2(s) !== null) return s;
    }
  },
  parse(input) { return AE.lines(input).map(l => +l.slice(l.lastIndexOf(" ") + 1)); },
  p1(input) { return this.parse(input).reduce((s, d) => s + (d < 35 ? 3 : d < 100 ? 1 : 0), 0); },
  p2(input) {
    let L = 100; const ds = this.parse(input);
    for (let i = 0; i < ds.length; i++) {
      const d = ds[i]; L -= 7; L += d < 35 ? 24 : d < 100 ? 16 : -18; L = Math.min(100, L);
      if (L <= 0) return i + 1;
    }
    return null;
  }
});
