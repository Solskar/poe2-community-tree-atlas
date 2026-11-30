# Launch validation experiment

Inspired by community feedback from rajtik. The goal is to measure agreement with the release tree, not to assume that the ExileCon preview and final release are identical.

## Before launch

1. Review incoming contributions and export the **Full JSON**, **Developer graph**, and **PoB export · preview** from the same workspace.
2. Save these locally, record UTC time, baseline and Git commit, and generate SHA-256 hashes. Publish only reviewed, shareable data; preserve a frozen pre-release snapshot separately from later updates.
3. Record the original 0.5 source snapshot. Atlas IDs like O62841 have numeric suffixes; all 3,910 historical Atlas keys have been checked against the original GGG data.json at commit bd87e6512c92b868542eddfb1ba4ea8b6dc2da36 (blob 04f67f6704c9076ddd4ae6ca67174224dfb72899): 3,910 key/skill/name agreements and zero missing identifiers. All 1,137 initial matches reference existing historical nodes. The developer exports now expose historicalSkillHashCandidate; this is deliberately not an official 1.0 ID. Existing contribution JSON is unchanged.

## At launch

Obtain the original 0.5 and release 1.0 tree snapshots, with source, version and checksum. Normalize both into JSON:

```json
{
  "schema": "poe2-normalized-tree-v1",
  "nodes": [{"skillHash": 62841, "name": "Example", "stats": ["Example"]}],
  "edges": []
}
```

This is an illustrative schema, not actual game data. Each edge is a pair of existing skill hashes, and the graph is undirected. The adapter scripts/normalize_toolkit.py accepts the currently documented GGG / rajtik tree-extractor data.json format (numeric node keys, skill, in/out, optional x/y). It records exclusions of virtual root links and self-loops. The historical source contains 5,152 numeric skill nodes and 6,069 distinct non-self skill edges after these exclusions. Future release format compatibility still needs testing.

```sh
python3 scripts/normalize_toolkit.py historical-data.json normalized-05.json
python3 scripts/normalize_toolkit.py release-data.json normalized-10.json
```

```sh
python3 scripts/compare_release.py --atlas frozen-graph.json --old normalized-05.json --release normalized-10.json --output comparison.json
```

Without spatial registration this reports hash survival, not mapping accuracy. For spatial validation, independently align official coordinates with the Atlas screenshot using documented anchors, and provide a JSON object mapping every official release skill hash with coordinates to [x,y] in Atlas pixels. Then add --registration release-pixels.json --tolerance 5. Report anchor residuals and sensitivity to tolerance; do not fit anchors from the same predictions being scored. Inspect ambiguous positions and replacements manually. Compare confirmed/absent observations separately from historical projections. Unverified endpoints are excluded from scored edges. Unknown new nodes and sockets need a separate audit.

Publish denominators, unresolved cases, version changes, and confidence breakdowns. Do not present position consistency as proof of unchanged stats, nor discrepancies as proof of mapper error: the tree may have changed between the preview and release.
