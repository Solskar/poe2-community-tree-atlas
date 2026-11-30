# Contributing to the Atlas

You do not need programming experience. Work on a small region you know well; a few carefully checked nodes or edges are more useful than many guesses.

## Using the application

1. Open the Atlas in a desktop browser. Optionally enter a public pseudonym, not your real name or email.
2. **Match:** select a historical node on the left, then its apparent preview counterpart on the right. Hover or inspect both to compare identifiers and stats. Use the appropriate confidence and change type; use the manual marker feature (Shift+click) if a preview node is missing.
3. **New nodes:** select or create a preview marker and classify its apparent type and family. Mark a guess as uncertain or estimated; do not enter guessed values as observed stats.
4. **Review:** check unresolved matches; confirm or reject only when you can distinguish the nodes clearly.
5. **Connections:** click adjacent preview nodes, choose confirmed/probable/uncertain/absent and save. Chain mode helps map consecutive edges. Never skip intermediate allocatable nodes or infer a link solely from proximity. A historical projection is not a verified preview connection.
6. **Inspector:** edit the preview node's name, type, stats and evidence when a legible tooltip becomes available. Transcribe the exact text. Provide a public source URL and timestamp where possible; source claims are not independently validated by the software.
7. **Submit my contribution:** click the prominent button in the Atlas, check the exportable record counts, download the JSON and open the linked [GitHub form](https://github.com/Solskar/poe2-community-tree-atlas/issues/new?template=contribution.yml). Drag the file into the JSON contribution field (or paste the JSON in a fenced code block if attachment fails), confirm the terms and submit the issue. A free GitHub account is required. Do not send an entire backup unless requested. Save a full backup locally before clearing browser data or switching browsers.

## Evidence conventions

- Visual identity: an observed resemblance, not proof of unchanged numerical stats.
- Probable / uncertain: keep the uncertainty explicit.
- Tooltip / reported official: exact text with its public source; these labels are contributor reports.
- Replacement by a socket: do not inherit the original passive modifiers.
- Absent connection: use only with positive visual evidence of absence; a covered or blurry area is uncertain, not absent.

Do not submit private, embargoed, stolen or unauthorized material. Do not include personal data, private links, access tokens or account details. Do not edit the historical GGG reference.

## Maintainer review

Import the contribution through the review workflow, not the backup restore command. Compare proposed changes with active records. Accept unambiguous new observations, individually arbitrate conflicts, and keep source notes. Recheck near-duplicate markers; the tool flags possible aliases without merging them automatically. Save a full backup before imports. Export updated graph and PoB preview snapshots after review.

A contribution issue is public after publication. If you want attribution, supply a pseudonym you are comfortable publishing. The repository is managed by the maintainer; contributors do not need write access.

The project aims to make the factual observation dataset reusable by third-party tool developers. Submit only material you are entitled to share. 
## Contribution licensing

By submitting a mapping contribution for inclusion, you confirm that you are entitled to share it and dedicate your own original observations, mappings, classifications and connection records under [CC0 1.0 Universal](docs/CC0-DATA.md), to the extent you hold rights in them. You do not grant rights in third-party game assets, copied game text or screenshots; link to public evidence rather than uploading material you cannot license. Optional pseudonym attribution is welcome, but not a condition of CC0 reuse. Original code contributions are submitted under the [MIT license](LICENSE). Please explicitly confirm these terms in your contribution issue or pull request. Contributions without that confirmation will not be merged.

