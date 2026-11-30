# Launch validation experiment

Inspired by community feedback from rajtik. The goal is to measure agreement with the release tree, not to assume that the ExileCon preview and final release are identical.

## Before launch

1. Review incoming contributions and export the **Full JSON**, **Developer graph**, and **PoB export · preview** from the same workspace.
2. Save these locally, record UTC time, baseline and Git commit, and generate SHA-256 hashes. Publish only reviewed, shareable data; preserve a frozen pre-release snapshot separately from later updates.
3. Record the original 0.5 source snapshot. Atlas IDs like O62841 have numeric suffixes; their status as official skill hashes must be checked against the original GGG source, not assumed from the name or numeric range. The developer exports now expose historicalSkillHashCandidate; this is deliberately not an official 1.0 ID. Existing contribution JSON is unchanged.

## At launch

Obtain the original 0.5 and release 1.0 tree snapshots, with source, version and checksum. Normalize both into JSON:

```json
{
  "schema": "poe2-normalized-tree-v1",
  "nodes": [{"skillHash": 62841, "name": "Example", "stats": ["Example"]}],
  "edges": []
}
```

This is an illustrative schema, not actual game data. Each edge is a pair of existing skill hashes, and the graph is undirected. Use a verified adapter from the actual game export or toolkit format when it becomes available. Do not silently drop nodes or edges.

```sh
python3 scripts/compare_release.py --atlas frozen-graph.json --old normalized-05.json --release normalized-10.json --output comparison.json
```

Without spatial registration this reports hash survival, not mapping accuracy. For spatial validation, independently align official coordinates with the Atlas screenshot using documented anchors, and provide a JSON object mapping every official release skill hash to [x,y] in Atlas pixels. Then add --registration release-pixels.json --tolerance 5. Report anchor residuals and sensitivity to tolerance; do not fit anchors from the same predictions being scored. Inspect ambiguous positions and replacements manually. Compare confirmed/absent observations separately from historical projections. Unverified endpoints are excluded from scored edges. Unknown new nodes and sockets need a separate audit.

Publish denominators, unresolved cases, version changes, and confidence breakdowns. Do not present position consistency as proof of unchanged stats, nor discrepancies as proof of mapper error: the tree may have changed between the preview and release.
