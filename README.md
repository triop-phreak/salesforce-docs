<!--
  salesforce-docs
  Author: Ben Kinder
  Last modified: 2027-01-01
-->

# salesforce-docs

All Salesforce documentation as local `.md`, fetched by GitHub Actions from runner IPs
(residential IPs get Akamai 403s for `.md` pages). Two sources:

- `docs/developer/<slug>/` — every `llms-*.txt` index from
  `developer.salesforce.com/docs/llms.txt` (Apex, SOQL, Agentforce, sf CLI, …),
  fetched from the `docs.salesforce.com/developer/current/en-us/<slug>/` mirror
  because `developer.salesforce.com` 403s runner IPs.
- `docs/help/<collection>/` — every collection from `docs.salesforce.com/llms.txt`
  (Admin, Architect, Developer, Legacy Developer, MuleSoft, Tableau), recursive llms shards.
  Flow Builder and Sales Engagement live here, not in the developer indexes.

`manifest.json` records the release, API version, fetch date and per-category page counts.
The fetcher only writes files whose content changed, so bot commits are clean diffs.
`failures.json` records pages that still failed after retries, with HTTP status and a
`retryable` flag (403/429/5xx/network; 404 and other 4xx are permanent).

## Running

`.github/workflows/fetch-docs.yml` runs weekly (Sundays 03:00 UTC) and on manual dispatch
(`Actions` tab → fetch-docs → Run workflow, with `release` / `api_version` inputs for a new
release, and `retry_failed` to only retry the retryable entries in `failures.json`). Ben
signs and pushes the initial commit; the bot pushes refreshes.

```fish
gh workflow run fetch-docs.yml --repo triop-phreak/salesforce-docs -f retry_failed=true
```

## Using it locally

```sh
git clone git@github.com:triop-phreak/salesforce-docs.git ~/salesforce-docs-repo
cd ~/salesforce-docs-repo && qmd collection add docs --name salesforce-docs-repo
```

Then `/refresh-docs`: `git fetch` + `git pull` (Ben only), then `qmd update && qmd embed`.
The `salesforce-docs` and `salesforce-docs-add` skills in `~/repos/hca-dev/.opencode/skills/`
query this mirror first and websearch only on weak or stale hits.

## New release

Dispatch the workflow with the new release number and API version
(`release = 128 + 2 × API version`, e.g. 266 / 69.0 for Spring '27 — confirm both on
Salesforce pages first; 69.0 was third-party-only as of 2026-12-31).
