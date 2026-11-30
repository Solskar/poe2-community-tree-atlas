#!/usr/bin/env python3
"""Normalize GGG / poe2-toolkit data.json for Atlas release comparisons."""
import argparse
import json
import math
from pathlib import Path
from compare_release import hash_id, official


def normalize(raw):
    if not isinstance(raw.get("nodes"), dict):
        raise ValueError("Expected GGG/toolkit data.json with keyed nodes")
    nodes = []
    edges = set()
    for key, n in raw["nodes"].items():
        h = hash_id(key)
        if hash_id(n["skill"]) != h:
            raise ValueError(f"Node key and skill disagree: {key}")
        row = {"skillHash": int(h)}
        for field in ("name", "stats"):
            if field in n:
                row[field] = n[field]
        if "x" in n or "y" in n:
            if not all(isinstance(n.get(k), (int, float)) and math.isfinite(n[k]) for k in ("x", "y")):
                raise ValueError(f"Invalid coordinates: {key}")
            row.update(x=n["x"], y=n["y"])
        row["isJewelSocket"] = n.get("isJewelSocket", False)
        nodes.append(row)
        for side in ("in", "out"):
            for other in n.get(side, []):
                edges.add(tuple(sorted((int(h), int(hash_id(other))))))
    result = {"schema": "poe2-normalized-tree-v1", "nodes": nodes, "edges": sorted(edges)}
    official(result)
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input")
    parser.add_argument("output")
    a = parser.parse_args()
    result = normalize(json.loads(Path(a.input).read_text(encoding="utf-8")))
    Path(a.output).write_text(json.dumps(result, indent=2, ensure_ascii=False)+"\n", encoding="utf-8")
    print(f'{len(result["nodes"])} nodes, {len(result["edges"])} unique edges')


if __name__ == "__main__":
    main()
