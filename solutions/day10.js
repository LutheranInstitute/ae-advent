/* ⚠ SPOILER · æ Advent day 10 · reference solver + input generator. MIT. */
AE.day(10, {
  title: { es: "La familia æsymov", en: "The æsymov family" },
  teaser: { es: "Una cabeza, muchas caras: color y corona.", en: "One head, many faces: colour and crown." },
  story: {
    es: `<p>Los æsymov comparten la misma cabeza; solo cambian <em>color</em> y <em>corona</em>. Canon: Private Client cian con check <code>v|</code> → <code>Cv</code>; æ.store verde con anillo de 7 puntos → <code>Go</code>; llm.store ámbar con luna creciente → <code>A)</code>; æææ QR azul con cuadro QR → <code>B#</code>; Yæl.com oro con sol de 12 rayos → <code>Y*</code>.</p>
<p>Tu entrada es una pared de caras: filas de fichas separadas por espacios, cada una letra de color + corona. Cualquier otra combinación es una falsificación.</p>
<p><b>¿Cuántas caras son canónicas?</b></p>`,
    en: `<p>The æsymovs share one head; only <em>colour</em> and <em>crown</em> change. Canon: Private Client cyan with the <code>v|</code> check → <code>Cv</code>; æ.store green with a 7-dot ring → <code>Go</code>; llm.store amber with a crescent moon → <code>A)</code>; æææ QR blue with a QR square → <code>B#</code>; Yæl.com gold with a 12-ray sun → <code>Y*</code>.</p>
<p>Your input is a wall of faces: rows of tokens separated by spaces, each a colour letter + crown. Any other combination is a forgery.</p>
<p><b>How many faces are canonical?</b></p>`
  },
  story2: {
    es: `<p>Las caras canónicas iguales que se tocan por un lado (arriba, abajo, izquierda, derecha) forman una región. El valor de una región es su tamaño × la cadencia de su edición en días: <code>Cv</code> 1 (cada post firmado), <code>Go</code> 7 (semanal), <code>A)</code> 30 (mensual), <code>B#</code> 91 (trimestral), <code>Y*</code> 365 (anual).</p>
<p><b>¿Cuál es el mayor valor de una región?</b></p>`,
    en: `<p>Identical canonical faces that touch on a side (up, down, left, right) form a region. A region's value is its size × its edition's cadence in days: <code>Cv</code> 1 (every signed post), <code>Go</code> 7 (weekly), <code>A)</code> 30 (monthly), <code>B#</code> 91 (quarterly), <code>Y*</code> 365 (annual).</p>
<p><b>What is the largest value of any region?</b></p>`
  },
  example: `Cv Cv Go G#
Cv A) Go Go
B# A) A) Y*
B# C* Y* Y*`,
  ex: [14, 1095],
  CAD: { "Cv": 1, "Go": 7, "A)": 30, "B#": 91, "Y*": 365 },
  parse(input) { return AE.lines(input).map(l => l.split(/\s+/)); },
  p1(input) { return this.parse(input).flat().filter(t => t in this.CAD).length; },
  p2(input) {
    const g = this.parse(input), seen = new Set(); let best = 0;
    for (let y = 0; y < g.length; y++) for (let x = 0; x < g[y].length; x++) {
      const t = g[y][x]; if (!(t in this.CAD) || seen.has(y + "," + x)) continue;
      let n = 0; const st = [[y, x]]; seen.add(y + "," + x);
      while (st.length) { const [a, b] = st.pop(); n++;
        for (const [da, db] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = a + da, q = b + db, k = p + "," + q;
          if (g[p] && g[p][q] === t && !seen.has(k)) { seen.add(k); st.push([p, q]); } } }
      best = Math.max(best, n * this.CAD[t]);
    }
    return best;
  },
  gen(r) {
    const C = Object.keys(this.CAD), S = 26, g = Array.from({ length: S }, () => Array(S).fill(null));
    const w = { "Cv": 9, "Go": 6, "A)": 4, "B#": 3, "Y*": 1 }; const bag = C.flatMap(c => Array(w[c]).fill(c));
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const nb = [g[y - 1] && g[y - 1][x], g[y][x - 1]].filter(Boolean);
      g[y][x] = nb.length && r.chance(0.55) ? r.pick(nb) : r.pick(bag);
    }
    const colors = "CGABY", crowns = "vo)#*";
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (r.chance(0.12)) { let f; do f = r.pick([...colors]) + r.pick([...crowns]); while (f in this.CAD); g[y][x] = f; }
    return g.map(row => row.join(" ")).join("\n");
  }
});
