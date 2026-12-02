/* æ Advent · shared helpers (PRNG, SHA-256, math). MIT. */
(function (G) {
  "use strict";
  const AE = G.AE = G.AE || { days: {} };
  function hash32(s) { let h = 2166136261 >>> 0; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; }
  /* mulberry32 seeded from FNV-1a of the seed string */
  AE.rng = function (seed) {
    let a = hash32(seed);
    const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    r.int = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
    r.pick = a => a[Math.floor(r() * a.length)];
    r.chance = p => r() < p;
    r.shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    r.hex = n => { let s = ""; while (s.length < n) s += Math.floor(r() * 16).toString(16); return s; };
    return r;
  };
  /* synchronous SHA-256 of a UTF-8 string, hex output */
  const ror = (x, n) => (x >>> n) | (x << (32 - n));
  let K = null, H0 = null;
  function consts() {
    K = []; H0 = []; let n = 2, c = 0;
    const frac = x => ((x - Math.floor(x)) * 4294967296) >>> 0;
    while (c < 64) { let p = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) { p = false; break; }
      if (p) { if (c < 8) H0[c] = frac(Math.pow(n, 1 / 2)); K[c] = frac(Math.pow(n, 1 / 3)); c++; } n++; }
  }
  AE.sha256 = function (str) {
    if (!K) consts();
    const bytes = new TextEncoder().encode(str), l = bytes.length, bl = ((l + 9 + 63) >> 6) << 6;
    const m = new Uint8Array(bl); m.set(bytes); m[l] = 0x80;
    const dv = new DataView(m.buffer), bits = l * 8;
    dv.setUint32(bl - 4, bits >>> 0); dv.setUint32(bl - 8, Math.floor(bits / 4294967296));
    const w = new Uint32Array(64); let h = H0.slice();
    for (let i = 0; i < bl; i += 64) {
      for (let t = 0; t < 16; t++) w[t] = dv.getUint32(i + t * 4);
      for (let t = 16; t < 64; t++) { const x = w[t - 15], y = w[t - 2];
        w[t] = (w[t - 16] + (ror(x, 7) ^ ror(x, 18) ^ (x >>> 3)) + w[t - 7] + (ror(y, 17) ^ ror(y, 19) ^ (y >>> 10))) >>> 0; }
      let [a, b, c, d, e, f, g, hh] = h;
      for (let t = 0; t < 64; t++) {
        const t1 = (hh + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + ((e & f) ^ (~e & g)) + K[t] + w[t]) >>> 0;
        const t2 = ((ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
        hh = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      h = [a, b, c, d, e, f, g, hh].map((v, k) => (v + h[k]) >>> 0);
    }
    return h.map(v => v.toString(16).padStart(8, "0")).join("");
  };
  AE.gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  AE.lcm = (a, b) => a / AE.gcd(a, b) * b;
  AE.lines = s => String(s).replace(/\r/g, "").split("\n").map(x => x.trim()).filter(Boolean);
  /* the ORIGIN network gates (from ORIGIN's NODES array) */
  AE.NODES = [
    { id: "origin", name: "x0:y0:z0:æ0" }, { id: "aaa", name: "æææ.com" }, { id: "pc", name: "PrivateClient.ai" },
    { id: "ael", name: "æl.net" }, { id: "li", name: "L:// Institute" }, { id: "cli", name: "cli.llc" },
    { id: "teo", name: "Teología LATAM" }, { id: "osw", name: "#OSW" }
  ];
  AE.day = (n, def) => { def.n = n; AE.days[n] = def; };
})(typeof window !== "undefined" ? window : globalThis);
/* per-player input: seed string + day → deterministic text */
(function (G) { const AE = G.AE; AE.input = (n, seed) => AE.days[n].gen(AE.rng(`æ-advent-2026|${n}|${seed}`)); })(typeof window !== "undefined" ? window : globalThis);
