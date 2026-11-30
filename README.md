# PoE2 Passive Tree Community Atlas

An unofficial, non-commercial community effort to reconstruct the Path of Exile 2 1.0 preview passive tree from public preview material and the historical 0.5 tree. Built with AI assistance, maintained by Solskar.

**Status: experimental preview v0.1.0 (Atlas V7.2).** Not affiliated with or endorsed by Grinding Gear Games. Not an official tree, a data leak, or a supported Path of Building import.

## Start contributing in 3 minutes

**[▶ Open the interactive Atlas](https://solskar.github.io/poe2-community-tree-atlas/)** — no installation or game account needed.

1. Choose a small area of the tree and select a mode: **Match nodes**, **New nodes**, **Review**, or **Connections**.
2. Record what you can actually see in the 1.0 preview. For connections, select two adjacent nodes and save the observation. Use the background and confirmed-edge filters to check your work.
3. Click **Submit my contribution** in the top bar and download your contribution JSON.
4. Open the [GitHub contribution form](https://github.com/Solskar/poe2-community-tree-atlas/issues/new?template=contribution.yml), add a short title, drag in the JSON file, optionally add evidence, tick both contribution terms and click **Create**.

A free GitHub account is needed only for submitting. Even a few carefully checked nodes or links are welcome! Your work stays in your browser until you submit it; the maintainer reviews submissions before merging them into the dataset.

## Use the Atlas

- Open the [interactive Atlas](https://solskar.github.io/poe2-community-tree-atlas/).
- Alternatively, download `index.html` from the repository and open it in a modern desktop browser. It is self-contained and does not require a server, installation or game account.
- The default interface language is English; French and German are also available.

![Atlas preview](docs/atlas-preview.png)

## Why this project exists

Many preview icons and cluster shapes appear similar to the historical tree, while some passives and jewel sockets appear to have moved or changed. The goal is to turn visual evidence into a machine-readable dataset, keeping assumptions separate from observations.

Initial baseline (2026-11-30):

| Item | Count |
| --- | ---: |
| Historical allocatable nodes/markers in filtered reference | 3,910 |
| Historical edges in filtered reference | 4,541 |
| Visual matches reported by maintainer | 1,066 |
| Uncertain matches | 69 |
| Probable passive-to-socket replacements | 2 |
| Annotated preview socket candidates | 60 |
| Explicitly confirmed community edges | 0 |

A visual match does not establish that the node's name, modifiers, numerical values, or connections stayed the same. In particular, historical edges are projections, not confirmed preview edges. This is a partial reconstruction, not a complete allocatable tree.

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md). Use the Atlas to match nodes, classify new ones, edit observed tooltip text, map connections, or review uncertain matches. Click **Submit my contribution** in the Atlas, download your JSON, then open the [contribution form](https://github.com/Solskar/poe2-community-tree-atlas/issues/new?template=contribution.yml), attach the file, confirm the terms and submit. A free GitHub account is required; no coding is needed. Do not include private information. Contributions are reviewed before they enter the maintained dataset; conflicting proposals do not overwrite existing observations automatically.

## Experimental preview build planner

Choose **Open build planner** to open a separate browser tab. Select the historical 0.5 or preview 1.0 tree, set your passive point budget (default 113), and click your first passive and then a target to allocate the shortest available path. The first passive costs one point. Confirmed connections are the default; historical projections are opt-in and shown as dashed orange links. Click an allocated node to remove it only if the remaining build stays connected. Build allocations are separate from contributions; export a standalone JSON (not a PoB or game build code). Every allocated main-tree passive costs one point, including the first; the chosen starting passive is not a verified class start. Switching versions resets the main allocation after confirmation. The planner reads the saved Atlas workspace without writing contributions.

Select a class and historical ascendancy to show its tree in the centre of the preview map. The ascendancy uses a separate adjustable budget (default 8), historical data from the pinned GGG 0.5 export, and a schematic central layout. There are 22 directly positioned historical ascendancy trees; Abyssal Lich is omitted because it uses overrides rather than its own positioned graph. Unknown future ascendancies and exclusive multiple-choice options are not simulated. These are experimental paths, not validated 1.0 builds. Allocation is in-memory; export before reloading.

### Jewel radius preview

In the dedicated build planner, enable **Jewel radius tool** and click any classified jewel socket to toggle its circle without spending points. Compare several sockets at the same radius setting. Small, Medium, Large and Very Large presets use the historical PoB values 1000, 1150, 1300 and 1500, with its documented game distance multiplier of 1.2 and the Atlas historical scale of 0.077 image pixels per world unit. Custom inner/outer radii and percentage radius increases are supported. The 1.0 preview circles are dashed because registration and future game values are not verified. A comparison table separates small passives, attributes, notables, keystones, sockets, unknown markers and allocated nodes for each selected socket. Expand a socket to inspect the individual modifiers and their provenance, and see repeated identical modifier lines with counts of covered and allocated passives. Historical projections and reported or estimated preview values are kept separate; the strongest available stat set is shown per node. These counts are not jewel-specific eligibility or stat calculations, and modifier text is not automatically summed. Unallocated sockets are flagged. Missing preview markers and potential duplicate markers limit accuracy. Ascendancy nodes are excluded.

References: [PoB radius definitions](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/dev/src/Modules/Data.lua), [game constants](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/dev/src/Data/Misc.lua), [radius membership](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/dev/src/Classes/PassiveTree.lua).

### Interface navigation

The main Atlas keeps mapping modes in their own toolbar. **Data & backups** groups imports, exports and moderation, while **View options** groups visual filters. The dedicated planner shows version and budget controls above the map, a sticky points/ascendancy/projection counter, quick radius toggle and undo, and searches the currently displayed tree. No allocation or contribution schema changes.

### Jewel modifier preview

Select a radius socket, then paste English jewel modifier lines. Recognized Time-Lost-style additions and increases to small/notable passive effects, selected attribute and damage/stat transformations, and notable replacements are displayed per passive. Affected and allocated affected notables are counted separately. Original stat provenance is retained. The example is illustrative, not an actual item roll. Complex, overlapping or unsupported modifiers are flagged; no stacking across sockets, game rounding or DPS calculation is attempted. Both socket and passive allocation are required for actual benefits. Historical projections remain uncertain in 1.0.

### Jewel analysis workspace

The single **Jewel analysis** shortcut opens the radius panel. Enable the radius preview and select one or several sockets; the comparison table switches the detailed analysis to the chosen socket. Notables are displayed first, with original modifiers and provenance on the left and configured or hypothetical effects on the right. Small passives and attributes follow. A separate gain ledger reports signed incremental changes for allocated socket + passives, and the unconstrained full-radius scenario. Only recognized simple additive values are summed; complex effects and unknown original replacements are listed separately.

The embedded historical Time-Lost candidate pool is extracted from PoB ModJewel.lua (pinned blob in data/jewel-affix-pool.json), retaining positive-weight entries for small/notable passives and general effect scaling. Filter by base and preview one minimum or maximum roll independently of the configured jewel. Alternatives are never summed; arbitrary user-entered outcome lists remain unassigned and excluded from totals. No probability, seed-specific mapping, roll compatibility, 1.0 verification, DPS or cross-jewel stacking is implied.

### Build stat overview

The planner includes a collapsible build-wide additive stat ledger. It separates historical, reported preview, estimated, projected and historical ascendancy sources. Configured jewel radius changes are shown as signed deltas only when the socket and passive are allocated. Alternative pool scenarios are excluded, unsupported affixes and overlapping jewel effects are flagged rather than summed. Radius visibility does not unequip a configured jewel. Unknown or complex modifiers remain listed for manual review. This is a partial passive modifier summary, not a character simulation or DPS prediction.

## For developers

- [Generic graph JSON](data/community-tree.json): node coordinates, annotations, observed and projected edges, confirmed adjacency and confidence metadata.
- [PoB-oriented preview fragment](data/pob-preview-fragment.json): PoB-shaped node records with synthetic IDs and approximate geometry. **Not directly loadable in PoB.**
- [PoB export documentation](docs/POB_EXPORT_FORMAT.md) and [data guide](docs/DATA_FORMAT.md).

Both published JSON snapshots are initial baseline exports; use the in-app export buttons for a current reviewed workspace. The initial PoB fragment contains 1,195 documented markers and 1,203 projected historical edges, but zero explicitly confirmed edges. IDs are local to the Atlas, not official game IDs. No observed tooltip statistics were entered in this initial fragment.

## Post-launch validation experiment

Inspired by community feedback from rajtik, the project also aims to compare a frozen pre-release reconstruction with the actual 1.0 tree after launch. See [the validation plan](docs/LAUNCH_VALIDATION.md). Historical hash candidates are exposed separately from synthetic preview IDs; hash survival alone is not evidence of mapping accuracy.

## Inspect or rebuild the application

`index.html` is the generated, standalone distribution. The readable application logic is in `src/app.js`; markup and CSS are in `src/template.html`; the input data and third-party visuals are separate under `data/` and `assets/`.

Maintainer workflow: after the automated build is installed, push source changes to a branch in this repository and wait for **Rebuild Atlas** under Actions. The workflow updates `index.html` and `SHA256SUMS.txt` on that branch if necessary. Review the generated commit before merging into `main`. Fork contributions must be reviewed and copied to a trusted maintainer branch before automated builds. A merge into `main` remains the publication step.

To regenerate exactly the bundled HTML, run `python scripts/build.py` with Python 3 (standard library only). The script recomputes the inline-script CSP hash. No npm dependencies, downloads or build-time network access are needed. Compare the rebuilt file with the published SHA-256 manifest. Do not manually edit the generated script without rebuilding its CSP hash.

## Privacy and security

The Atlas has no account, analytics, backend or application-initiated network connection. Browser storage, if available, is local to your browser and origin. Import/export uses local JSON files. GitHub Pages itself is hosted by GitHub and is subject to its own privacy policies; opening the hosted site is a network request. Contributions submitted to a public issue are public. See [SECURITY.md](SECURITY.md) for limitations and reporting.

## Credits and rights

See [CREDITS.md](CREDITS.md) for data and asset provenance and scope. No license in this repository grants rights to third-party game assets. Original application code is licensed under [MIT](LICENSE). Original community observations contributed under the project terms are dedicated under [CC0 1.0](docs/CC0-DATA.md). This does not license GGG data, images, historical modifiers or third-party contributions without permission. See [licensing scope](docs/LICENSING.md) and [contribution terms](CONTRIBUTING.md).
