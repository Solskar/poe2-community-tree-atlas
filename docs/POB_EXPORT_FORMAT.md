# Community Atlas — PoB-oriented preview export

Unofficial preview reconstruction. This is a data exchange format for developers, **not an installable Path of Building tree**.

## Usage
Open `index.html`, load your reviewed database if needed, then click **PoB export · preview**. The resulting `PoE2_PoB_preview_fragment.json` reflects the active database. Pending proposals are included separately and do not become accepted connections or statistics.

## Reference implementation inspected
Path of Building Community for PoE2, local 0.5 source snapshot supplied by the project maintainer:
- `src/TreeData/0_5/tree.lua`
- `src/Classes/PassiveTree.lua` (loader, node types, orbit geometry and connection processing)
- `src/Classes/PassiveSpec.lua` (allocation encoding)

Repository: https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2
Historical export: https://github.com/grindinggear/poe2-skilltree-export

## Format: `poe2-community-pob-preview-fragment-v1`
- `treeFragment.nodes`: numeric-keyed records shaped after PoB's node data (`skill`, `stringId`, `name`, `stats`, `group`, `orbit`, `orbitIndex`, `connections`, and type flags where known). This is only a fragment.
- `treeFragment.groups`: one synthetic group per node, with approximate x/y in historical tree units, orbit 0. Raw image pixels are retained in `nodeMetadata`. The transform is based on the historical atlas alignment and is not an official beta coordinate system.
- `treeFragment.jewelSlots`: synthetic numeric IDs for classified or annotated sockets, not necessarily independently confirmed.
- `nodeMetadata`: Atlas code, old node reference, source and confidence for the identity/type/stats; historical and estimated modifiers remain separate from `stats`. `stats` includes only reported tooltip or reported-official text, not independently verified official data.
- `atlasToNumericId`: deterministic reversible mapping within this Atlas baseline. IDs exceed 65535 deliberately, are NOT official GGG IDs, and are not suitable for in-game or PoB build-code encoding.
- `confirmedEdges`: unique undirected links accepted into the active database, explicitly confirmed and not under unresolved edge dispute. The fragment stores each link once; PoB's current loader establishes adjacency in both directions. Orbit 0 is an approximation (straight connector).
- `reportedEdges` / `projectedEdges`: uncertain, rejected, disputed and historical-projection information remains separate from the fragment's links.
- `possibleAliases`: nearby candidate markers which may be duplicate observations. No automatic merging.
- `pendingProposals`, `unresolvedNodeConflicts`, `unresolvedEdgeConflicts`: moderation data, not accepted observations.
- `excludedMarkers`: unidentified candidates and decorative markers omitted from the fragment, with positions.

## Missing for a fully loadable PoB tree
Official IDs, class starts and their class lists, ascendancy structures, switchable attribute options, exact group/orbit geometry and curved connectors, sprite/icon references, assets, tree-version registration and compatible stat parsing. The topology itself is incomplete. Do not overwrite any official `TreeData` file.

The initial dataset has **zero explicitly confirmed connections** in the collaborative connection registry. Historical projections must be treated as hypotheses, even if both endpoints were visually matched. This export is intended for review, reconstruction and developer-side adapters.

The original V7.1 HTML export and its JSON were tested using Chromium with the HTML loaded into memory, including a synthetic confirmed link, a probable link and a reported tooltip. No direct PoB import was attempted. This is not a security or redistribution-rights audit; review the existing Atlas and third-party asset licenses before public release.
