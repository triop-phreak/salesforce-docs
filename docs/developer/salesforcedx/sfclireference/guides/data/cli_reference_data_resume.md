---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ad260f61624611f516b89ba89d4cf5d50032bf9352d75c8e5570baee4842d08
title: data resume
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/data/cli_reference_data_resume.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data_resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95adc404cf03c51b154d3ccb7228eec3ac8cd63d054a305d431257ab4bb455f4
products:
  - Salesforce Platform
---


# data resume

View the status of a bulk data load job or batch.

## Description for data resume

Run this command using the job ID or batch ID returned from the "sf data delete bulk" or "sf data upsert bulk" commands.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--batch-id` | `-b` | **Type:** Value<br><br>ID of the batch whose status you want to view; you must also specify the job ID. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br>**Required**<br><br>ID of the job whose status you want to view. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for data resume

View the status of a bulk load job:

```shell
sf data resume --job-id 750xx000000005sAAA
```

View the status of a bulk load job and a specific batches:

```shell
sf data resume --job-id 750xx000000005sAAA --batch-id 751xx000000005nAAA
```

