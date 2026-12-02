/* ⚠ SPOILER · æ Advent day 11 · reference solver + input generator. MIT. */
AE.day(11, {
  title: { es: "Las signaturas del Oso", en: "The Bear's signatures" },
  teaser: { es: "Basilea, 1569. Un oso, un panal y cuadernillos por todas partes.", en: "Basel, 1569. A bear, a honeycomb and gatherings everywhere." },
  story: {
    es: `<p>La <b>Biblia del Oso</b>, traducción de Casiodoro de Reina, se imprimió en Basilea en 1569; su portada muestra un oso alcanzando un panal de miel. Los impresores marcaban los pliegos con <em>signaturas</em>: letra del cuadernillo + número de hoja + cara (<code>r</code> recto, <code>v</code> vuelto).</p>
<p>Convención de este acertijo (no es la colación real del libro): el alfabeto de signaturas tiene 23 letras, <code>A B C D E F G H I K L M N O P Q R S T V X Y Z</code> (sin J, U ni W). Cada cuadernillo tiene 8 hojas. Primero van los cuadernillos de una letra (<code>A</code>…<code>Z</code>), luego los dobles (<code>Aa</code>…<code>Zz</code>), luego los triples (<code>Aaa</code>…). Así <code>A1</code> es la hoja 1, <code>B1</code> la hoja 9 y <code>Aa1</code> la hoja 185.</p>
<p>Tu entrada es un plan de lectura: rangos <code>INICIO-FIN</code>. <b>Suma los números de hoja de todos los extremos (inicio y fin) de todos los rangos.</b></p>`,
    en: `<p>The <b>Bear Bible</b> (Biblia del Oso), Casiodoro de Reina's Spanish translation, was printed in Basel in 1569; its title page shows a bear reaching for a honeycomb. Printers marked sheets with <em>signatures</em>: gathering letter + leaf number + side (<code>r</code> recto, <code>v</code> verso).</p>
<p>This puzzle's convention (not the book's real collation): the signature alphabet has 23 letters, <code>A B C D E F G H I K L M N O P Q R S T V X Y Z</code> (no J, U or W). Each gathering has 8 leaves. Single-letter gatherings come first (<code>A</code>…<code>Z</code>), then doubled (<code>Aa</code>…<code>Zz</code>), then tripled (<code>Aaa</code>…). So <code>A1</code> is leaf 1, <code>B1</code> leaf 9 and <code>Aa1</code> leaf 185.</p>
<p>Your input is a reading plan: ranges <code>START-END</code>. <b>Add up the leaf numbers of every endpoint (start and end) of every range.</b></p>`
  },
  story2: {
    es: `<p>Cada hoja tiene dos páginas: el recto de la hoja <code>n</code> es la página <code>2n−1</code> y el vuelto la <code>2n</code>. Cada rango cubre todas las páginas desde su inicio hasta su fin, ambos incluidos.</p>
<p><b>¿Cuántas páginas distintas cubre el plan completo?</b></p>`,
    en: `<p>Each leaf has two pages: the recto of leaf <code>n</code> is page <code>2n−1</code> and the verso is page <code>2n</code>. Each range covers every page from its start to its end, inclusive.</p>
<p><b>How many distinct pages does the whole plan cover?</b></p>`
  },
  example: `A1r-A2v
A2r-B1r
Aa3v-Aa3v`,
  ex: [388, 18],
  AL: "ABCDEFGHIKLMNOPQRSTVXYZ",
  sig(s) {
    const m = s.match(/^([A-Za-z]+)(\d+)([rv])$/), L = m[1], k = L.length, i = this.AL.indexOf(L[0].toUpperCase());
    const leaf = ((k - 1) * 23 + i) * 8 + +m[2]; return { leaf, page: 2 * leaf - (m[3] === "r" ? 1 : 0) };
  },
  parse(input) { return AE.lines(input).map(l => l.split("-").map(x => this.sig(x.trim()))); },
  p1(input) { return this.parse(input).reduce((s, [a, b]) => s + a.leaf + b.leaf, 0); },
  p2(input) {
    const iv = this.parse(input).map(([a, b]) => [a.page, b.page]).sort((x, y) => x[0] - y[0]); let tot = 0, cs = -1, ce = -2;
    for (const [s, e] of iv) { if (s > ce + 1) { if (ce >= cs && cs >= 0) tot += ce - cs + 1; cs = s; ce = e; } else ce = Math.max(ce, e); }
    if (cs >= 0) tot += ce - cs + 1; return tot;
  },
  name(leaf, side) {
    const g = Math.floor((leaf - 1) / 8), k = Math.floor(g / 23) + 1, i = g % 23, ch = this.AL[i];
    return ch + ch.toLowerCase().repeat(k - 1) + ((leaf - 1) % 8 + 1) + side;
  },
  gen(r) {
    const out = [], MAX = 23 * 3 * 8;
    for (let i = 0; i < 90; i++) {
      const sp = r.int(1, 2 * MAX - 1), ep = Math.min(2 * MAX, sp + r.int(0, 44));
      const p2s = p => this.name(Math.ceil(p / 2), p % 2 ? "r" : "v");
      out.push(`${p2s(sp)}-${p2s(ep)}`);
    }
    return out.join("\n");
  }
});
