---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50abbc31ba83bed68808eab8ca22e544a15be7c2747a1c851597eae1edb626c3
title: force data bulk status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/force/cli_reference_force_data_bulk_status.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_force_data_bulk_status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0db4b4b65db6abb35c1d24e8d423aae35b8beea86acb05366ed0e566514e8a7
products:
  - Salesforce Platform
---


# force data bulk status

View the status of a bulk data load job or batch. Uses Bulk API 1.0.

## Description for force data bulk status

Run this command using the job ID or batch ID returned from the "sf force data bulk delete" or "sf force data bulk upsert" commands.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--batch-id` | `-b` | **Type:** Value<br><br>ID of the batch whose status you want to view; you must also specify the job ID. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br>**Required**<br><br>ID of the job whose status you want to view. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for force data bulk status

View the status of a bulk load job in your default org:

```shell
sf force data bulk status --job-id 750xx000000005sAAA
```

View the status of a bulk load job and a specific batches in an org with alias my-scratch:

```shell
sf force data bulk status --job-id 750xx000000005sAAA --batch-id 751xx000000005nAAA --target-org my-scratch
```

