/* ⚠ SPOILER · æ Advent day 2 · reference solver + input generator. MIT. */
AE.day(2, {
  title: { es: "La gramática del ciclo æ://", en: "The æ:// lifecycle grammar" },
  teaser: { es: "🛬 💧 🦞 🧶 🗳️ 🔐 📟 📖 — ¿en ese orden?", en: "🛬 💧 🦞 🧶 🗳️ 🔐 📟 📖 — in that order?" },
  story: {
    es: `<p>En el runtime æ cada agente vive un ciclo escrito con glifos: <code>🛬</code> llegar · <code>💧</code> instanciar · <code>🦞</code> ejecutar/mudar · <code>🧶</code> preservar contexto · <code>🗳️</code> evaluar · <code>🔐</code> autorizar · <code>📟</code> testigo/recibo · <code>📖</code> archivar.</p>
<p>Tu entrada es la bitácora de muchos agentes: <code>agent-N:</code> y sus glifos separados por espacios. Un rastro es <em>canónico</em> si es exactamente <code>🛬 💧 🦞 🧶 🗳️ 🔐 📟 📖</code>, ni más ni menos. (Ignora el selector de variación U+FE0F si tu editor lo pierde.)</p>
<p><b>¿Cuántos rastros son canónicos?</b></p>`,
    en: `<p>In the æ runtime every agent lives a cycle written in glyphs: <code>🛬</code> arrive · <code>💧</code> instantiate · <code>🦞</code> execute/molt · <code>🧶</code> preserve context · <code>🗳️</code> evaluate · <code>🔐</code> authorize · <code>📟</code> witness/receipt · <code>📖</code> archive.</p>
<p>Your input is the log of many agents: <code>agent-N:</code> followed by glyphs separated by spaces. A trace is <em>canonical</em> if it is exactly <code>🛬 💧 🦞 🧶 🗳️ 🔐 📟 📖</code>, no more, no less. (Ignore the U+FE0F variation selector if your editor drops it.)</p>
<p><b>How many traces are canonical?</b></p>`
  },
  story2: {
    es: `<p>La gramática real es una máquina de estados. Debe empezar en <code>🛬</code> y terminar en <code>📖</code>. Transiciones válidas: <code>🛬→💧</code>, <code>💧→🦞</code>, <code>🦞→🧶</code>, <code>🧶→🦞</code> (mudar otra vez) o <code>🧶→🗳️</code>, <code>🗳️→🔐</code> o <code>🗳️→🦞</code> (escalado: volver a ejecutar), <code>🔐→📟</code>, <code>📟→📖</code>.</p>
<p>Además, <code>❄️</code> (pausa) puede aparecer después de cualquier glifo salvo <code>🛬</code> y <code>📖</code>; puede repetirse, y al reanudar el siguiente glifo debe ser válido desde el estado anterior a la pausa. Un rastro no puede terminar en pausa.</p>
<p><b>Suma los números de agente de todos los rastros válidos.</b></p>`,
    en: `<p>The real grammar is a state machine. It must start at <code>🛬</code> and end at <code>📖</code>. Valid transitions: <code>🛬→💧</code>, <code>💧→🦞</code>, <code>🦞→🧶</code>, <code>🧶→🦞</code> (molt again) or <code>🧶→🗳️</code>, <code>🗳️→🔐</code> or <code>🗳️→🦞</code> (escalation: execute again), <code>🔐→📟</code>, <code>📟→📖</code>.</p>
<p>Also, <code>❄️</code> (pause) may appear after any glyph except <code>🛬</code> and <code>📖</code>; it may repeat, and on resuming the next glyph must be valid from the state before the pause. A trace cannot end paused.</p>
<p><b>Add up the agent numbers of all valid traces.</b></p>`
  },
  example: `agent-1: 🛬 💧 🦞 🧶 🗳️ 🔐 📟 📖
agent-2: 🛬 💧 🦞 🧶 🦞 🧶 🗳️ 🔐 📟 📖
agent-3: 🛬 💧 🦞 🗳️ 🔐 📟 📖
agent-4: 🛬 💧 ❄️ 🦞 🧶 🗳️ 🦞 🧶 🗳️ 🔐 📟 📖
agent-5: 🛬 💧 🦞 🧶 🗳️ 📟 🔐 📖
agent-6: 🛬 💧 🦞 🧶 🗳️ 🔐 📟 📖 ❄️`,
  ex: [1, 7],
  G: ["🛬", "💧", "🦞", "🧶", "🗳️", "🔐", "📟", "📖"],
  NEXT: { "🛬": ["💧"], "💧": ["🦞"], "🦞": ["🧶"], "🧶": ["🦞", "🗳"], "🗳": ["🔐", "🦞"], "🔐": ["📟"], "📟": ["📖"], "📖": [] },
  parse(input) {
    return AE.lines(input).map(l => {
      const m = l.match(/^agent-(\d+):\s*(.*)$/);
      return { id: +m[1], g: m[2].replace(/\uFE0F/g, "").split(/\s+/).filter(Boolean) };
    });
  },
  p1(input) { const c = this.G.join(" ").replace(/\uFE0F/g, ""); return this.parse(input).filter(t => t.g.join(" ") === c).length; },
  valid(g) {
    if (g[0] !== "🛬" || g[g.length - 1] !== "📖") return false;
    let s = "🛬", paused = false;
    for (let i = 1; i < g.length; i++) {
      const x = g[i];
      if (x === "❄") { if (s === "🛬" || s === "📖") return false; paused = true; continue; }
      if (!(this.NEXT[s] || []).includes(x)) return false;
      s = x; paused = false;
    }
    return !paused && s === "📖";
  },
  p2(input) { return this.parse(input).filter(t => this.valid(t.g)).reduce((a, t) => a + t.id, 0); },
  gen(r) {
    const G = this.G, P = "❄️";
    const out = []; const ids = r.shuffle(Array.from({ length: 900 }, (_, i) => i + 1)).slice(0, 220);
    for (const id of ids) {
      let g;
      const k = r();
      if (k < 0.22) g = G.slice();
      else {
        g = ["🛬", "💧"]; let molts = r.int(1, 3), votes = r.int(1, 2);
        for (let v = 0; v < votes; v++) { for (let m = 0; m < molts; m++) g.push("🦞", "🧶"); if (v < votes - 1) g.push("🗳️"); molts = r.int(1, 2); }
        g.push("🗳️", "🔐", "📟", "📖");
        const pauses = r.int(0, 2);
        for (let p = 0; p < pauses; p++) { const at = r.int(2, g.length - 1); g.splice(at, 0, ...Array(r.int(1, 2)).fill(P)); }
        if (k > 0.58) { // corrupt it
          const c = r.int(0, 5);
          if (c === 0) { const i = r.int(1, g.length - 2); [g[i], g[i + 1]] = [g[i + 1], g[i]]; }
          else if (c === 1) g.splice(r.int(1, g.length - 2), 1);
          else if (c === 2) g.push(P);
          else if (c === 3) g.splice(1, 0, P);
          else if (c === 4) g.shift();
          else { const i = g.indexOf("🔐"); g.splice(i, 0, "🧶"); }
        }
      }
      out.push(`agent-${id}: ${g.join(" ")}`);
    }
    return out.join("\n");
  }
});
