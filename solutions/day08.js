/* ⚠ SPOILER · æ Advent day 8 · reference solver + input generator. MIT. */
AE.day(8, {
  title: { es: "Fonemas para una voz pequeña", en: "Phonemes for a tiny voice" },
  teaser: { es: "Antes de hablar, la voz necesita fonemas.", en: "Before it speaks, the voice needs phonemes." },
  story: {
    es: `<p>Nuestras voces pequeñas (tiny-voca-latam) leen fonemas, no letras. Este acertijo usa un inventario <em>conceptual</em> de reglas, no el real del modelo. Tu entrada: reglas <code>grafema -&gt; fonema</code>, una línea en blanco y luego la transcripción.</p>
<p>Pasa todo a minúsculas. Una palabra es una secuencia de letras (cualquier otro carácter separa palabras). Lee cada palabra de izquierda a derecha: en cada posición aplica la regla del grafema <em>más largo</em> que coincida; si ninguna coincide, la letra es su propio fonema. El fonema <code>∅</code> es mudo y no cuenta. Un fonema de varios caracteres (como <code>tʃ</code>) cuenta como uno.</p>
<p><b>¿Cuántos fonemas tiene la transcripción?</b></p>`,
    en: `<p>Our tiny voices (tiny-voca-latam) read phonemes, not letters. This puzzle uses a <em>conceptual</em> rule inventory, not the model's real one. Your input: rules <code>grapheme -&gt; phoneme</code>, a blank line, then the transcript.</p>
<p>Lowercase everything. A word is a run of letters (any other character separates words). Read each word left to right: at each position apply the rule of the <em>longest</em> matching grapheme; if none matches, the letter is its own phoneme. The phoneme <code>∅</code> is silent and doesn't count. A multi-character phoneme (like <code>tʃ</code>) counts as one.</p>
<p><b>How many phonemes does the transcript have?</b></p>`
  },
  story2: {
    es: `<p>Para entrenar la voz importan los pares. Dentro de cada palabra, cuenta cada par de fonemas consecutivos (bigrama) tras quitar los mudos.</p>
<p><b>Multiplica cuántas veces aparece el bigrama más frecuente por el número de bigramas distintos.</b></p>`,
    en: `<p>To train the voice, pairs matter. Inside each word, count every pair of consecutive phonemes (bigram) after removing the silent ones.</p>
<p><b>Multiply how many times the most frequent bigram appears by the number of distinct bigrams.</b></p>`
  },
  example: `ch -> tʃ
ll -> ʝ
qu -> k
rr -> r:
h -> ∅

hola llama chorro, queso que`,
  ex: [17, 22],
  parse(input) {
    const [head, ...rest] = String(input).replace(/\r/g, "").split(/\n\s*\n/);
    const rules = new Map(); for (const l of AE.lines(head)) { const [a, b] = l.split("->").map(s => s.trim()); rules.set(a.toLowerCase(), b); }
    const maxLen = Math.max(1, ...[...rules.keys()].map(k => [...k].length));
    const words = rest.join("\n").toLowerCase().match(/\p{L}+/gu) || [];
    return words.map(w => {
      const ch = [...w], ph = []; let i = 0;
      while (i < ch.length) {
        let done = false;
        for (let L = Math.min(maxLen, ch.length - i); L >= 1; L--) { const gr = ch.slice(i, i + L).join(""); if (rules.has(gr)) { const p = rules.get(gr); if (p !== "∅") ph.push(p); i += L; done = true; break; } }
        if (!done) { ph.push(ch[i]); i++; }
      }
      return ph;
    });
  },
  p1(input) { return this.parse(input).reduce((s, w) => s + w.length, 0); },
  p2(input) {
    const cnt = new Map();
    for (const w of this.parse(input)) for (let i = 0; i + 1 < w.length; i++) { const k = w[i] + "\u0001" + w[i + 1]; cnt.set(k, (cnt.get(k) || 0) + 1); }
    return Math.max(0, ...cnt.values()) * cnt.size;
  },
  gen(r) {
    const base = [["ch", "tʃ"], ["ll", "ʝ"], ["qu", "k"], ["rr", "r:"], ["h", "∅"], ["gü", "gw"], ["ñ", "ɲ"], ["v", "b"], ["z", "s"], ["y", "ʝ"], ["á", "a"], ["é", "e"], ["í", "i"], ["ó", "o"], ["ú", "u"], ["æ", "ae"], ["sh", "ʃ"], ["tz", "ts"]];
    const rules = base.filter(() => r.chance(0.8));
    const words = ["agente", "principal", "hilo", "llave", "chispa", "perro", "guerra", "horizonte", "cielo", "cinco", "queso", "quema", "voz", "zapato", "niño", "pingüino", "guitarra", "guerrero", "chorro", "lluvia", "hacia", "xilófono", "yema", "mañana", "corazón", "canción", "año", "wætz", "æl", "nodo", "red", "testigo", "recibo", "autoridad", "contexto", "molt", "oso", "miel", "biblia", "rostro", "sala", "película", "fonema", "voca", "hermes", "hark", "asimov", "luz", "noche", "portal", "jet", "origen", "cuchillo", "chiquillo", "quehacer", "zorro", "huella", "shalom", "quetzal"];
    const lines = [];
    for (let i = 0; i < 70; i++) { const n = r.int(5, 11), ws = []; for (let k = 0; k < n; k++) ws.push(r.pick(words)); lines.push(ws.join(r.pick([" ", " ", " ", ", "])) + r.pick([".", "", "!", "?"])); }
    return rules.map(([a, b]) => `${a} -> ${b}`).join("\n") + "\n\n" + lines.join("\n");
  }
});
