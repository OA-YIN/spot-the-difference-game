# Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/OA-YIN/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/OA-YIN/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A polished, fully offline spot-the-difference game with four hand-drawn SVG
scenes — a cozy café, a seaside harbor, a night market and a sunny garden.
Each level hides **nine differences** between two side-by-side pictures.

## How to play

Open `game/index.html` in any modern browser (double-click it — it works from
`file://`, no server, no build step, zero network requests).

- Click or tap a difference on **either** picture; it gets ringed on both.
- The **Remaining** counter shows how many differences are still hiding.
- Wrong taps are mistakes (−15). Consecutive finds earn streak bonuses.
- **Hint** (−30, limited per difficulty) glows near a remaining difference
  without pointing at the exact spot.
- Difficulties: **Relaxed** (5 hints, generous tap targets), **Normal**
  (3 hints), **Challenge** (2 hints, smaller targets, countdown that shrinks
  on later levels: 3:00 → 2:15).
- Keyboard: focus a picture, move the ring with the arrow keys
  (`Shift` for bigger steps), confirm with `Enter`. `H` = hint, `P` = pause.
- Optional WebAudio beeps (off by default, no audio assets).
  `prefers-reduced-motion` is respected.

## Project layout

```
game/
  index.html   page structure
  styles.css   all styling
  data.js      levels, difference coordinates, difficulty + scoring data
  scenes.js    hand-drawn SVG scene renderers (side "a" vs side "b")
  game.js      state, input, timer, scoring, hints, overlays, sound
screenshots/   genuine browser renders
LICENSE        MIT
NOTES.md       pending official-kit integration (main.ts / vendor)
test.py        verification script
```

Classic scripts (not ES modules) are used deliberately so the game runs from
`file://` without CORS issues.

## Testing

```
python3 test.py
```

Checks JS syntax (via Node, if available), that every level has exactly nine
in-bounds differences, that both scene variants render and actually differ,
that `game/` contains no external URLs or network calls, and file-size limits.
