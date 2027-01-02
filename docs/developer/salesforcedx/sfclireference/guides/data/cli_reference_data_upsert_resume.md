---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 733e5f27ce42e96ba1f868674321edd98fcbe20a9c8dcdac44e49df0806132c4
title: data upsert resume
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/data/cli_reference_data_upsert_resume.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data_upsert_resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9da1be68a6d9809fe55d07c799e443c535d373b7dbc1b0560020ba81be3baeee
products:
  - Salesforce Platform
---


# data upsert resume

Resume a bulk upsert job that you previously started. Uses Bulk API 2.0.

## Description for data upsert resume

The command uses the job ID returned from the "sf data upsert bulk" command or the most recently-run bulk upsert job.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br><br>ID of the job you want to resume. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br><br>Username or alias of the target org. Not required if the "target-org" configuration variable is already set. |
| `--use-most-recent` | N/A | **Type:** Boolean<br>**Default value:** `true`<br><br>Use the ID of the most recently-run bulk job. |
| `--wait` | N/A | **Type:** Value<br><br>Number of minutes to wait for the command to complete before displaying the results. |

## Examples for data upsert resume

Resume a bulk upsert job from your default org using an ID:

```shell
sf data upsert resume --job-id 750xx000000005sAAA
```

Resume the most recently run bulk upsert job for an org with alias my-scratch:

```shell
sf data upsert resume --use-most-recent --target-org my-scratch
```

