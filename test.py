#!/usr/bin/env python3
"""Verification checks for the Spot the Difference game.

Run: python3 test.py   (Node is used for JS checks when available.)
"""
import pathlib
import re
import shutil
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent
GAME = ROOT / "game"
failures = []


def check(name, ok, detail=""):
    print(("PASS " if ok else "FAIL ") + name + (f" — {detail}" if detail else ""))
    if not ok:
        failures.append(name)


# --- file layout + size limits -------------------------------------------------
for rel in ["game/index.html", "game/styles.css", "game/data.js",
            "game/scenes.js", "game/game.js", "LICENSE", "README.md"]:
    check(f"exists {rel}", (ROOT / rel).is_file())

index = GAME / "index.html"
check("index.html <= 1 MiB", index.stat().st_size <= 1024 * 1024,
      f"{index.stat().st_size} bytes")

# --- zero network: no external URLs / network APIs in game/ --------------------
bad_patterns = [r"https?://", r"//cdn", r"\bfetch\s*\(", r"XMLHttpRequest",
                r"WebSocket", r"@import", r"url\(\s*['\"]?https?:"]
for path in sorted(GAME.iterdir()):
    text = path.read_text(encoding="utf-8")
    hits = [p for p in bad_patterns if re.search(p, text)]
    check(f"no external refs in game/{path.name}", not hits, ", ".join(hits))

# local references in index.html must exist inside game/
html = index.read_text(encoding="utf-8")
for ref in re.findall(r'(?:src|href)="([^"]+)"', html):
    check(f"local ref {ref} exists", (GAME / ref).is_file())

# --- JS syntax + data/scene logic via Node --------------------------------------
node = shutil.which("node")
if node:
    for name in ["data.js", "scenes.js", "game.js"]:
        r = subprocess.run([node, "--check", str(GAME / name)],
                           capture_output=True, text=True)
        check(f"node --check {name}", r.returncode == 0, r.stderr.strip()[:200])

    probe = r"""
const fs = require("fs");
const root = process.argv[1];
eval(fs.readFileSync(root + "/game/data.js", "utf8") +
     fs.readFileSync(root + "/game/scenes.js", "utf8") +
     ";globalThis.__g = { LEVELS, SCENES, VIEW_W, VIEW_H };");
const { LEVELS, SCENES, VIEW_W, VIEW_H } = globalThis.__g;
const out = { levels: [] };
for (const lv of LEVELS) {
  const a = SCENES[lv.id]("a", "a-"), b = SCENES[lv.id]("b", "b-");
  out.levels.push({
    id: lv.id, diffs: lv.diffs.length,
    inBounds: lv.diffs.every(d => d.x >= 0 && d.x <= VIEW_W && d.y >= 0 && d.y <= VIEW_H && d.r > 0),
    svgA: a.includes("<svg") && a.includes('class="marks"'),
    svgB: b.includes("<svg") && b.includes('class="marks"'),
    sidesDiffer: a.replaceAll("a-", "x-") !== b.replaceAll("b-", "x-"),
    // every difference centre must be the unique nearest target to itself
    selfMatch: lv.diffs.every((d, i) => {
      let best = -1, bd = 1e9;
      lv.diffs.forEach((o, j) => { const dist = Math.hypot(d.x - o.x, d.y - o.y);
        if (dist <= o.r && dist < bd) { best = j; bd = dist; } });
      return best === i;
    })
  });
}
console.log(JSON.stringify(out));
"""
    r = subprocess.run([node, "-e", probe, str(ROOT)],
                       capture_output=True, text=True)
    check("node data/scene probe runs", r.returncode == 0, r.stderr.strip()[:300])
    if r.returncode == 0:
        import json
        data = json.loads(r.stdout)
        check("4 levels", len(data["levels"]) == 4)
        for lv in data["levels"]:
            check(f"{lv['id']}: exactly 9 differences", lv["diffs"] == 9)
            check(f"{lv['id']}: coordinates in bounds", lv["inBounds"])
            check(f"{lv['id']}: both sides render SVG + overlay", lv["svgA"] and lv["svgB"])
            check(f"{lv['id']}: side A differs from side B", lv["sidesDiffer"])
            check(f"{lv['id']}: each centre self-matches uniquely", lv["selfMatch"])
else:
    print("SKIP node checks (node not found)")

# --- screenshots (if present): size limits ---------------------------------------
shots = sorted((ROOT / "screenshots").glob("*")) if (ROOT / "screenshots").is_dir() else []
for shot in shots:
    if shot.suffix.lower() in {".png", ".jpg", ".jpeg"}:
        check(f"screenshot {shot.name} <= 256 KiB",
              shot.stat().st_size <= 256 * 1024, f"{shot.stat().st_size} bytes")

print()
if failures:
    print(f"{len(failures)} FAILURE(S): {failures}")
    sys.exit(1)
print("All checks passed.")
