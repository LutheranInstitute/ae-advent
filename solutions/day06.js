/* ⚠ SPOILER · æ Advent day 6 · reference solver + input generator. MIT. */
AE.day(6, {
  title: { es: "La cartelera de la sala", en: "The sala's billboard" },
  teaser: { es: "Películas 9:16 a 30 fps, y un límite de 4 MB.", en: "9:16 films at 30 fps, and a 4 MB limit." },
  story: {
    es: `<p>La sala <code>æ://motion_pictures</code> proyecta películas verticales 9:16 de 1080×1920 a <b>30 fps</b>. Cada línea de la cartelera: <code>slug mm:ss.ff kbps</code>, donde <code>ff</code> son fotogramas (0–29) y <code>kbps</code> la tasa media en kilobits por segundo (1 kbps = 1000 bits/s).</p>
<p>Una película cabe en la sala si su tamaño, <code>segundos × kbps × 1000 / 8</code> bytes, es como mucho <code>4 000 000</code> bytes. (Pista: compáralo en fotogramas para evitar decimales.)</p>
<p><b>Suma los fotogramas de todas las películas que caben.</b></p>`,
    en: `<p>The sala <code>æ://motion_pictures</code> shows vertical 9:16 films, 1080×1920 at <b>30 fps</b>. Each billboard line: <code>slug mm:ss.ff kbps</code>, where <code>ff</code> are frames (0–29) and <code>kbps</code> the average rate in kilobits per second (1 kbps = 1000 bits/s).</p>
<p>A film fits if its size, <code>seconds × kbps × 1000 / 8</code> bytes, is at most <code>4 000 000</code> bytes. (Hint: compare in frames to avoid decimals.)</p>
<p><b>Add up the frames of all the films that fit.</b></p>`
  },
  story2: {
    es: `<p>Noche de estreno con <b>dos pantallas</b>, A y B, ambas libres en el fotograma 0. Toma <em>todas</em> las películas en el orden de la cartelera; cada una va a la pantalla que quede libre antes (si empatan, A). Tras cada película, su pantalla necesita un intermedio de 15 s (<code>450</code> fotogramas) antes de la siguiente.</p>
<p><b>¿En qué fotograma termina la última película?</b> (el final de la que acabe más tarde, sin contar su intermedio)</p>`,
    en: `<p>Premiere night with <b>two screens</b>, A and B, both free at frame 0. Take <em>all</em> films in billboard order; each goes to the screen that frees up first (ties go to A). After each film its screen needs a 15 s intermission (<code>450</code> frames) before the next one.</p>
<p><b>At which frame does the last film end?</b> (the end of whichever finishes latest, not counting its intermission)</p>`
  },
  example: `origin-flight-es 01:00.00 380
tu-sala-es 01:00.22 330
luxar-ae-space-es 00:59.06 405
aguanta-ae-dude-es 01:00.15 900`,
  ex: [5398, 4087],
  parse(input) {
    return AE.lines(input).map(l => { const m = l.match(/^(\S+) (\d+):(\d+)\.(\d+) (\d+)$/); return { slug: m[1], f: (+m[2] * 60 + +m[3]) * 30 + +m[4], kbps: +m[5] }; });
  },
  p1(input) { return this.parse(input).filter(x => x.f * x.kbps <= 960000).reduce((s, x) => s + x.f, 0); },
  p2(input) {
    const free = [0, 0]; let end = 0;
    for (const x of this.parse(input)) { const s = free[1] < free[0] ? 1 : 0; const e = free[s] + x.f; end = Math.max(end, e); free[s] = e + 450; }
    return end;
  },
  gen(r) {
    const REAL = ["waetz-asimov-01-es", "laboratorio-de-voz-es", "opensourcesince1517-es", "clillc-es", "elenco-es", "opensourceware-since-1517-es", "aguanta-ae-dude-es", "origin-flight-es", "ola-abierta-emprende-es", "tu-sala-es", "luxar-ae-space-es"];
    const W = ["molt", "nodo", "faro", "oso", "jet", "loft", "torre", "hilo", "voz", "rostro", "red", "miel", "portal", "testigo"];
    const out = [], used = new Set();
    for (let i = 0; i < 48; i++) {
      let slug; do slug = r.chance(0.25) ? r.pick(REAL) : `${r.pick(W)}-${r.pick(W)}-${r.pick(["es", "en"])}`; while (used.has(slug)); used.add(slug);
      const sec = r.int(38, 72), ff = r.int(0, 29);
      out.push(`${slug} ${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}.${String(ff).padStart(2, "0")} ${r.int(260, 720)}`);
    }
    return out.join("\n");
  }
});
