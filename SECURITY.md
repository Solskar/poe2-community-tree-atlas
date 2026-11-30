# Security and privacy

## Scope

The Atlas is a static HTML/JavaScript application. It runs locally and is not connected to the game client, game accounts, APIs, telemetry or a server-side database. The hosted page is served by GitHub Pages; GitHub's infrastructure may retain its own access logs.

- A content security policy limits scripts to the bundled SHA-256 hash and disables application network connections, frames, objects and workers. Inline styles and data/blob images are allowed for rendering and exports.
- Imported contribution files are parsed as JSON, with a 12 MiB limit, record/identifier validation and guards against dangerous object keys. Imported text is untrusted. Proposals are staged for review; a backup restoration is intentionally a separate operation.
- Source references supplied by contributors are not independently verified. Do not open suspicious links or run files sent by contributors. Accept JSON only through the supported importer.
- Local storage is best-effort, not a secure vault or a cloud backup. Keep exported backups, especially before changing versions.
- Pseudonyms and observations in exported files can be public when attached to public issues. Do not include credentials or personal information.

## Reporting a vulnerability

Use GitHub's private vulnerability reporting feature if enabled for this repository. Otherwise open an issue requesting a private reporting channel, without exposing exploit details or personal data. Please include the Atlas version, a minimal reproduction, and the affected function; do not publish malicious payloads in a public contribution issue.

## Verification limits

The V7.2 review candidate underwent targeted import and CSP tests. The packaged build has been loaded in Chromium in memory, and baseline counts, both languages and JSON export buttons were tested. The environment blocked direct local HTTP/file navigation, so the final GitHub Pages deployment and browser persistence still require a real-browser check. This is not a formal security audit or a guarantee of absence of vulnerabilities.
