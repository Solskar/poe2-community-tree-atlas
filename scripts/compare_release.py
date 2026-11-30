#!/usr/bin/env python3
"""Compare frozen Atlas observations with normalized official tree snapshots.

No network, no automatic coordinate alignment, no claim of preview accuracy
from hash survival alone. See docs/LAUNCH_VALIDATION.md.
"""
import argparse
import collections
import hashlib
import json
import math
from pathlib import Path


def load(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def digest(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def hash_id(value):
    s = str(value)
    if not s.isascii() or not s.isdigit() or not 0 <= int(s) <= 65535:
        raise ValueError(f"Invalid skill hash: {value!r}")
    return str(int(s))


def official(obj):
    # Normalized adapter contract; do not guess the future game-file schema.
    if obj.get("schema") != "poe2-normalized-tree-v1":
        raise ValueError("Expected normalized official tree; see documentation")
    nodes = {}
    for n in obj["nodes"]:
        h = hash_id(n["skillHash"])
        if h in nodes:
            raise ValueError(f"Duplicate skill hash {h}")
        nodes[h] = n
    edges = set()
    for a, b in obj["edges"]:
        a, b = hash_id(a), hash_id(b)
        if a == b or a not in nodes or b not in nodes:
            raise ValueError("Invalid official edge")
        edges.add(tuple(sorted((a, b))))
    return nodes, edges


def compare(graph, old, new, registered=None, tolerance=5):
    if graph.get("schema") != "poe2-preview-graph-v1":
        raise ValueError("Expected Atlas developer graph export")
    old_nodes, _ = official(old)
    new_nodes, new_edges = official(new)
    registered = registered or {}
    by_confidence = collections.defaultdict(collections.Counter)
    rows, verified = [], {}
    disputed = set()
    for p in graph.get("unresolvedNodeConflicts", []):
        r = p.get("incoming", {})
        disputed.update(x for x in (r.get("beta"), r.get("old")) if x)
    historical_counts = collections.Counter(n.get("oldId") for n in graph["nodes"] if n.get("oldId"))
    for n in graph["nodes"]:
        old_id = n.get("oldId")
        if not old_id:
            continue
        h = hash_id(old_id[1:]) if isinstance(old_id, str) and old_id.startswith("O") else None
        confidence = n.get("identityStatus") or "unknown"
        row = {"atlasId": n["id"], "oldId": old_id, "historicalSkillHashCandidate": h,
               "confidence": confidence, "change": n.get("change")}
        if h not in old_nodes:
            state = "historical_hash_unverified"
        elif historical_counts[old_id] != 1 or n["id"] in disputed or old_id in disputed:
            state = "disputed_or_duplicate"
        elif h not in new_nodes:
            state = "hash_missing_in_release"
        elif n.get("change") in ("replaced_by_socket", "old_socket_repurposed", "replaced_by_node"):
            state = "replacement_needs_review"
        elif h not in registered:
            state = "hash_survives_position_unverified"
        else:
            x, y = registered[h]
            distance = math.hypot(n["x"] - x, n["y"] - y)
            row["distancePx"] = round(distance, 3)
            # If another official node is also within tolerance, position is ambiguous.
            nearby = [k for k, (px, py) in registered.items()
                      if math.hypot(n["x"] - px, n["y"] - py) <= tolerance]
            if distance <= tolerance and len(nearby) == 1:
                state = "position_consistent"
                verified[n["id"]] = h
            elif distance <= tolerance:
                state = "position_ambiguous"
            else:
                state = "position_discrepancy"
        row["status"] = state
        if h in old_nodes and h in new_nodes:
            row["nameUnchanged"] = old_nodes[h].get("name") == new_nodes[h].get("name") if "name" in old_nodes[h] and "name" in new_nodes[h] else None
            row["statsUnchanged"] = old_nodes[h].get("stats") == new_nodes[h].get("stats") if "stats" in old_nodes[h] and "stats" in new_nodes[h] else None
        by_confidence[confidence][state] += 1
        rows.append(row)
    edge_rows = []
    for source, records in (("observed", graph.get("edges", [])), ("projected", graph.get("projectedEdges", []))):
        for e in records:
            a, b = e["a"], e["b"]
            status = e.get("status")
            if e.get("conflictPending") or (source == "observed" and status not in ("confirmed", "absent")):
                outcome = "not_scored"
            elif a not in verified or b not in verified:
                outcome = "endpoint_unverified"
            else:
                present = tuple(sorted((verified[a], verified[b]))) in new_edges
                outcome = "consistent" if present == (status != "absent") else "discrepancy"
            edge_rows.append({"a": a, "b": b, "source": source, "observation": status, "status": outcome})
    return {"schema": "poe2-atlas-release-comparison-v1", "baseline": graph.get("baseline"),
            "registeredReleaseNodes": len(registered), "releaseNodes": len(new_nodes),
            "tolerancePx": tolerance, "nodeCounts": dict(collections.Counter(r["status"] for r in rows)),
            "byConfidence": {k: dict(v) for k, v in by_confidence.items()},
            "edgeCounts": {s: dict(collections.Counter(e["status"] for e in edge_rows if e["source"] == s)) for s in ("observed", "projected")},
            "nodes": rows, "edges": edge_rows,
            "limitations": ["Hash survival is not proof of correct preview mapping.",
                            "Position consistency is conditional on the supplied registration and tolerance.",
                            "Discrepancies may reflect game changes between preview and release.",
                            "New nodes and unmatched sockets require a separate position-based audit."]}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--atlas", required=True)
    p.add_argument("--old", required=True)
    p.add_argument("--release", required=True)
    p.add_argument("--registration", help="JSON mapping all release skill hashes to registered Atlas pixels")
    p.add_argument("--tolerance", type=float, default=5)
    p.add_argument("--output", required=True)
    a = p.parse_args()
    if not math.isfinite(a.tolerance) or a.tolerance <= 0:
        p.error("Tolerance must be finite and positive")
    old, new = load(a.old), load(a.release)
    reg = None
    if a.registration:
        reg = {hash_id(k): v for k, v in load(a.registration).items()}
        release_nodes = official(new)[0]
        spatial_nodes = {k for k, n in release_nodes.items() if "x" in n and "y" in n}
        if set(reg) != (spatial_nodes or set(release_nodes)):
            p.error("Registration must cover every release node with coordinates (or every node if no coordinates supplied)")
        if any(len(v) != 2 or not all(isinstance(x, (int, float)) and math.isfinite(x) for x in v) for v in reg.values()):
            p.error("Invalid registration coordinates")
    result = compare(load(a.atlas), old, new, reg, a.tolerance)
    result["inputSHA256"] = {k: digest(v) for k, v in vars(a).items() if k in ("atlas", "old", "release", "registration") and v}
    Path(a.output).write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps({k: result[k] for k in ("nodeCounts", "byConfidence", "edgeCounts")}, indent=2))


if __name__ == "__main__":
    main()
