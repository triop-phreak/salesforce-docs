---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68f74849f3bd3a80883285260f6cd8bce33f4905af346e66777a1d363b2e7989
title: data update resume
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/data/cli_reference_data_update_resume.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data_update_resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c8296f530de887d1b0d10a3566459b320f139e5ab581f24be4898d31068ec8a
products:
  - Salesforce Platform
---


# data update resume

Resume a bulk update job that you previously started. Uses Bulk API 2.0.

## Description for data update resume

When the original "sf data update bulk" command times out, it displays a job ID. To see the status and get the results of the bulk update, run this command by either passing it the job ID or using the --use-most-recent flag to specify the most recent bulk update job.

Using either `--job-id` or `--use-most-recent` will properly resolve to the correct org where the bulk job was started based on the cached data by "data update bulk".

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br><br>Job ID of the bulk update. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--use-most-recent` | N/A | **Type:** Boolean<br><br>Use the job ID of the bulk update job that was most recently run. |
| `--wait` | `-w` | **Type:** Value<br><br>Time to wait for the command to finish, in minutes. |

## Examples for data update resume

Resume a bulk update job using a job ID:

```shell
sf data update resume --job-id 750xx000000005sAAA
```

Resume the most recently run bulk update job:

```shell
sf data update resume --use-most-recent
```

