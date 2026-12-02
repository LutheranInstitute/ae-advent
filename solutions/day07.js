/* ⚠ SPOILER · æ Advent day 7 · reference solver + input generator. MIT. */
AE.day(7, {
  title: { es: "La retícula de puntos", en: "The dot lattice" },
  teaser: { es: "Los detalles pequeños desaparecen. Las figuras se disuelven y vuelven.", en: "Small details vanish. Figures dissolve and come back." },
  story: {
    es: `<p>La capa de puntos de nuestras películas convierte una figura en una retícula. Tu entrada es un dibujo de <code>#</code> (tinta) y <code>.</code> (papel). Filas y columnas se cuentan desde 0.</p>
<p>Los puntos caen solo donde fila y columna son ambas <em>pares</em> y la celda tiene tinta. Pero a este tamaño los detalles pequeños desaparecen: un punto <em>sobrevive</em> solo si al menos 2 de sus 8 celdas vecinas tienen tinta (fuera del dibujo cuenta como papel).</p>
<p><b>¿Cuántos puntos sobreviven?</b></p>`,
    en: `<p>The dot layer of our films turns a figure into a lattice. Your input is a drawing of <code>#</code> (ink) and <code>.</code> (paper). Rows and columns count from 0.</p>
<p>Dots land only where row and column are both <em>even</em> and the cell is ink. But at this size small details vanish: a dot <em>survives</em> only if at least 2 of its 8 neighbouring cells are ink (outside the drawing counts as paper).</p>
<p><b>How many dots survive?</b></p>`
  },
  story2: {
    es: `<p>Efecto <em>disolver y reensamblar</em>. Cada punto superviviente en <code>(fila r, columna c)</code> se mueve en cada paso <code>vx = ((7c + 3r) mod 7) − 3</code> columnas y <code>vy = ((5r + c) mod 5) − 2</code> filas, dando la vuelta por los bordes del dibujo (ancho W, alto H).</p>
<p><b>¿Cuál es el primer paso t &gt; 0 en el que todos los puntos vuelven a la vez a su lugar original?</b></p>`,
    en: `<p>The <em>dissolve and reassemble</em> effect. Each surviving dot at <code>(row r, column c)</code> moves every step by <code>vx = ((7c + 3r) mod 7) − 3</code> columns and <code>vy = ((5r + c) mod 5) − 2</code> rows, wrapping around the drawing's edges (width W, height H).</p>
<p><b>What is the first step t &gt; 0 at which every dot is back at its original place at the same time?</b></p>`
  },
  example: `##......
###.....
###...#.
........
..##....
..##....`,
  ex: [4, 24],
  dots(input) {
    const g = AE.lines(input), H = g.length, W = g[0].length, ink = (r, c) => r >= 0 && r < H && c >= 0 && c < W && g[r][c] === "#", out = [];
    for (let r = 0; r < H; r += 2) for (let c = 0; c < W; c += 2) {
      if (!ink(r, c)) continue; let n = 0;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if ((dr || dc) && ink(r + dr, c + dc)) n++;
      if (n >= 2) out.push([r, c]);
    }
    return { W, H, out };
  },
  p1(input) { return this.dots(input).out.length; },
  p2(input) {
    const { W, H, out } = this.dots(input); let L = 1;
    for (const [r, c] of out) {
      const vx = ((7 * c + 3 * r) % 7) - 3, vy = ((5 * r + c) % 5) - 2;
      const px = vx ? W / AE.gcd(vx, W) : 1, py = vy ? H / AE.gcd(vy, H) : 1;
      L = AE.lcm(L, AE.lcm(px, py));
    }
    return L;
  },
  gen(r) {
    const W = r.int(48, 72), H = r.int(30, 46), g = Array.from({ length: H }, () => Array(W).fill("."));
    for (let k = 0; k < 9; k++) {
      const cx = r.int(0, W - 1), cy = r.int(0, H - 1);
      if (r.chance(0.5)) { const R = r.int(3, 8); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ((x - cx) ** 2 + ((y - cy) * 1.6) ** 2 <= R * R) g[y][x] = "#"; }
      else { const w = r.int(3, 14), h = r.int(2, 8); for (let y = cy; y < Math.min(H, cy + h); y++) for (let x = cx; x < Math.min(W, cx + w); x++) g[y][x] = "#"; }
    }
    for (let k = 0; k < 40; k++) g[r.int(0, H - 1)][r.int(0, W - 1)] = "#";
    return g.map(row => row.join("")).join("\n");
  }
});
