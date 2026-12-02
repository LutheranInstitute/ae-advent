# æ Advent · æ://advent 2026

**▶ Jugar / Play: https://lutheraninstitute.github.io/ae-advent/**

12 días · 24 estrellas · acertijos originales del contexto æ:// #OSW.
12 days · 24 stars · original puzzles from the æ:// #OSW context.

Inspirado en [Advent of Code](https://adventofcode.com/) de Eric Wastl. Sin afiliación: ningún texto, historia ni entrada de Advent of Code se usa aquí.
Inspired by [Advent of Code](https://adventofcode.com/) by Eric Wastl. Not affiliated: no Advent of Code text, story or input is used here.

## ES · Cómo se juega
- Escribe tu nombre o una semilla. Tu entrada se genera **en tu navegador** a partir de esa semilla; nada se envía a ningún servidor.
- Del 1 al 12 de diciembre de 2026, un día nuevo se abre cada medianoche, hora de Chicago (America/Chicago).
- Cada día tiene dos partes; la parte 2 aparece al resolver la parte 1. Cada parte vale una ⭐.
- La respuesta se comprueba en tu navegador comparando hashes SHA-256 (no hay respuesta en texto plano en la página, pero el código es abierto: juega primero, lee después).

## EN · How to play
- Type your name or a seed. Your input is generated **in your browser** from that seed; nothing is sent anywhere.
- From December 1 to 12, 2026, a new day opens each midnight, Chicago time (America/Chicago).
- Each day has two parts; part 2 appears once part 1 is solved. Each part is worth one ⭐.
- Answers are checked in your browser by comparing SHA-256 hashes (no plain-text answer on the page, but the code is open: play first, read later).

## Días / Days
| # | ES | EN |
|---|---|---|
| 1 | Despegue en x0:y0:z0:æ0 | Takeoff at x0:y0:z0:æ0 |
| 2 | La gramática del ciclo æ:// | The æ:// lifecycle grammar |
| 3 | El Evidence Bus | The Evidence Bus |
| 4 | El eje de autoridad | The authority axis |
| 5 | Manifiestos æQR | æQR manifests |
| 6 | La cartelera de la sala | The sala's billboard |
| 7 | La retícula de puntos | The dot lattice |
| 8 | Fonemas para una voz pequeña | Phonemes for a tiny voice |
| 9 | cli entra, llc sale | cli in, llc out |
| 10 | La familia æsymov | The æsymov family |
| 11 | Las signaturas del Oso | The Bear's signatures |
| 12 | Muchos agentes. Un principal. | Many agents. One principal. |

Notas de veracidad / truth notes: los æQR son conceptuales (no escaneables); el inventario de fonemas del día 8 es conceptual, no el del modelo tiny-voca; la colación del día 11 (23 letras, cuadernillos de 8 hojas) es una convención del acertijo, no la del libro de 1569; `rename`/`dissolve` del día 9 son una extensión del acertijo.

## Repo
- `index.html` — el juego completo, un solo archivo sin recursos externos / the whole game, one file, no external assets (built by `tools/build.py`).
- `src/template.html` — interfaz / UI.
- `solutions/` — ⚠ **SPOILERS**: generadores de entrada + solucionadores de referencia por día / input generators + reference solvers per day; `node solutions/test.js` prueba ejemplos + 3 semillas / tests examples + 3 seeds; `node solutions/solve.js 1 --seed "tu-semilla"`.
- `solutions/day01.mec` — boceto mæchlæng / Mech del día 1 (sketch, not yet run).
- `tools/e2e.py` — prueba headless con Playwright / headless Playwright check.

Enlaces / links: [ORIGIN · æ://🛩️](https://myaelmendez.github.io/origin/flight/) · [æ://motion_pictures](https://lutheraninstitute.github.io/molt-photos/)

Licencia / License: MIT (estilo reutilizado de ORIGIN, también MIT / look reused from ORIGIN, also MIT). Fork freely. Preserve attribution.

#opensourceware · #OSW · Many agents. One principal.

æ dude · L://
