# Entry layout notes

Structured per the Make.fun spot-the-difference bounty spec:

- `game/` — static game, zero network requests, no build step.
  `game/index.html` plus classic scripts (`data.js`, `scenes.js`, `game.js`)
  and `styles.css`, all loaded from inside `game/`, `file://`-compatible.
- `screenshots/` — 4 genuine browser renders of the game (first by name is
  the cover), each within the size and dimension caps.
- `LICENSE` — MIT.
- `main.ts` — Node 22 entry point, standard library only; copies `game/` and
  `screenshots/` to the output directory and writes `dossier.json` with
  `buildDossier`. Local check: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
- `vendor/makefun-game.ts` — the official kit's copy, byte-identical,
  unchanged.
- `test.py` — local checks (layout, sizes, no external references, JS syntax,
  level/difference data, screenshot caps): `python3 test.py`.
