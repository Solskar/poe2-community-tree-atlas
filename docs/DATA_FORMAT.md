# Data and export guide

All preview coordinates use the supplied 2005 × 2048 image, origin top-left, y increasing down. IDs are stable Atlas identifiers within a baseline, not official GGG IDs. `O...` denotes historical IDs; `B-C...` denotes a candidate marker; `B-P-x-y` is a manually positioned marker; `J...` denotes an annotated socket candidate. Markers at nearly identical positions can be aliases.

## Source inputs (used by scripts/build.py)

- `historical-nodes.json`: filtered historical records with names, descriptions, positions and sprite references.
- `historical-edges.json`: historical connectivity and drawing geometry.
- `beta-markers.json`: preliminary candidate positions and annotated sockets.
- `historical-sprites.json`: atlas image crop coordinates.
- `initial-matches.json`: 1,137 initial observations with old/new IDs, position, change type, confidence and notes.

## Exported data

- **Contribution JSON:** `poe2-tree-community-v7` with the baseline ID, contributor label, new/changed matches, new-node records, edges and node details. The application is the reference implementation for import validation. Earlier compatible V5/V6 contributions can be reviewed. Do not use a graph export as a contribution or backup.
- **Full backup:** active workspace plus review information. Restore explicitly via the backup command, never as an ordinary contribution. Keep backups private if they contain unpublished notes.
- **Generic developer graph:** `community-tree.json` (`poe2-preview-graph-v1`), including all available candidate markers, observations, confirmed adjacency and historical edge projections. Use only confirmed, undisputed links for a strict topology. The initial dataset has no explicitly confirmed edges.
- **PoB-oriented preview fragment:** `pob-preview-fragment.json`; see [POB_EXPORT_FORMAT.md](POB_EXPORT_FORMAT.md). It uses an approximate coordinate transform and synthetic numeric IDs. It is not a drop-in replacement for a PoB tree file.

Snapshots are generated from the pristine initial application state. Later changes are not automatically published; the maintainer must regenerate and publish the reviewed dataset. Confidence labels are evidence classifications, not calibrated statistical probabilities. Do not equate reported tooltip text with independently verified official data.
