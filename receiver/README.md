# Private contribution inbox

Do not deploy until the maintainer has enabled R2 and reviewed Cloudflare billing and privacy settings. Keep the bucket private; never enable public R2 access. No GitHub token is needed. The receiver accepts only bounded v7 contribution packets from the Atlas origin, applies a per-IP rate limit and deduplicates identical packets by SHA-256. Origin checks are not authentication and rate limits are not complete bot protection. Records are untrusted; the existing Atlas arbitration remains mandatory. Consider Turnstile or stronger abuse controls before a larger public launch.

From the repository root in Codespaces:
```sh
npx wrangler login
npx wrangler r2 bucket create poe2-atlas-inbox
npx wrangler deploy --config receiver/wrangler.toml
```

Copy the HTTPS Worker URL printed by deploy and append /submit. Build:
```sh
ATLAS_RECEIVER_URL=https://poe2-atlas-inbox.YOUR-SUBDOMAIN.workers.dev/submit python3 scripts/build.py
node --check src/app.js
node --check receiver/worker.mjs
git ls-files -z | sort -z | xargs -0 sha256sum | grep -v '  SHA256SUMS.txt$' > SHA256SUMS.txt
```

Only the public Atlas origin enables direct submission; offline files and other origins retain the GitHub/export workflow. The endpoint is not a secret. Do not publish any credentials. Test from the published origin with a small contribution, verify the receipt and private R2 object, then remove the test object. Download pending JSON files from the R2 dashboard and import them via the existing contribution review workflow. Identical packets use the same object name; no automatic deletion or acceptance occurs.

Before enabling direct submission update public privacy documentation to disclose the Cloudflare receiver, IP-based rate limiting and storage/retention policy. Decide retention and delete rejected or processed submissions as appropriate. Do not send private information. The service does not store raw IP addresses in the JSON objects.
