---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cac3b3d109be4017bc610571431f360a4bcf790df960a81cd536895c256d457a
title: data export resume
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/data/cli_reference_data_export_resume.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data_export_resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 980f169454914ad478a7594caf73e00d2402161c0c9cece0f76ca3a631591001
products:
  - Salesforce Platform
---


# data export resume

Resume a bulk export job that you previously started. Uses Bulk API 2.0.

## Description for data export resume

When the original "data export bulk" command times out, it displays a job ID. To see the status and get the results of the bulk export, run this command by either passing it the job ID or using the --use-most-recent flag to specify the most recent bulk export job.

Using either `--job-id` or `--use-most-recent` will properly resolve to the correct org where the bulk job was started based on the cached data by "data export bulk".

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br><br>Job ID of the bulk export. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--use-most-recent` | N/A | **Type:** Boolean<br><br>Use the job ID of the bulk export job that was most recently run. |

## Examples for data export resume

Resume a bulk export job run by specifying a job ID:

```shell
sf data export resume --job-id 750xx000000005sAAA
```

Resume the most recently-run bulk export job:

```shell
sf data export resume --use-most-recent
```

