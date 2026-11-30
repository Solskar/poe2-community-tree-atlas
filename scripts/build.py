#!/usr/bin/env python3
"""Rebuild the standalone index.html from auditable source and data. Python stdlib only."""
from pathlib import Path
import json, base64, hashlib
ROOT = Path(__file__).resolve().parents[1]

def read(name):
    return (ROOT / name).read_text(encoding="utf-8")

def literal(obj):
    # Escape script delimiters without changing the decoded string values.
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")

parts = ["\n"]
for var, path in [("OLD", "data/historical-nodes.json"), ("EDGES", "data/historical-edges.json"), ("BETA", "data/beta-markers.json"), ("SPRITES", "data/historical-sprites.json")]:
    parts.append(f"const {var}={literal(json.loads(read(path)))};\n")
for var, path, mime in [("IMG", "assets/beta-tree.png", "image/png"), ("ATLAS", "assets/historical-icons.webp", "image/webp")]:
    url = f"data:{mime};base64," + base64.b64encode((ROOT / path).read_bytes()).decode("ascii")
    parts.append(f"const {var}={literal(url)};\n")
parts.append("const INITIAL_MATCHES=" + literal(json.loads(read("data/initial-matches.json"))) + ";\n")
parts.append("const HIST_ASC=" + literal(json.loads(read("data/historical-ascendancies.json"))) + ";\n")
parts.append(read("src/app.js"))
parts.append("const JEWEL_POOL=" + literal(json.loads(read("data/jewel-affix-pool.json"))) + ";\n")
parts.append(read("src/jewel-effects.js"))
parts.append(read("src/planner.js"))
script = "".join(parts)
assert "</script" not in script.lower(), "Unexpected closing script tag"
digest = base64.b64encode(hashlib.sha256(script.encode("utf-8")).digest()).decode("ascii")
html = read("src/template.html").replace("@@SCRIPT_HASH@@", digest).replace("@@APP_SCRIPT@@", script)
(ROOT / "index.html").write_bytes(html.encode("utf-8"))
print("Built index.html", len(html.encode("utf-8")), "bytes; CSP SHA-256", digest)
