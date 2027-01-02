---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7de3b8f914457fe7f940e7ed25e8ab2eced759cb336efcbe484ce6c728f7bd3f
title: data import resume
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/data/cli_reference_data_import_resume.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data_import_resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d578c86accfaaba9f7492b4e32d5225bb6cd08a39d66181e7c4b05b835ae2b0
products:
  - Salesforce Platform
---


# data import resume

Resume a bulk import job that you previously started. Uses Bulk API 2.0.

## Description for data import resume

When the original "sf data import bulk" command times out, it displays a job ID. To see the status and get the results of the bulk import, run this command by either passing it the job ID or using the --use-most-recent flag to specify the most recent bulk import job.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br><br>Job ID of the bulk import. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--use-most-recent` | N/A | **Type:** Boolean<br><br>Use the job ID of the bulk import job that was most recently run. |
| `--wait` | `-w` | **Type:** Value<br><br>Time to wait for the command to finish, in minutes. |

## Examples for data import resume

Resume a bulk import job to your default org using an ID:

```shell
sf data import resume --job-id 750xx000000005sAAA
```

Resume the most recently run bulk import job for an org with alias my-scratch:

```shell
sf data import resume --use-most-recent --target-org my-scratch
```

