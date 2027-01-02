---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd8db2ef5a2faabaed5a09cce57c2abb472936713f198f47520c23d26385ba39
title: data delete resume
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/data/cli_reference_data_delete_resume.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data_delete_resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d85f54cfae5b7f5fe8f42c09da1103b73d90a5111998e7caed339a3d0c30fcb1
products:
  - Salesforce Platform
---


# data delete resume

Resume a bulk delete job that you previously started. Uses Bulk API 2.0.

## Description for data delete resume

The command uses the job ID returned by the "sf data delete bulk" command or the most recently-run bulk delete job.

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

## Examples for data delete resume

Resume a bulk delete job from your default org using an ID:

```shell
sf data delete resume --job-id 750xx000000005sAAA
```

Resume the most recently run bulk delete job for an org with alias my-scratch:

```shell
sf data delete resume --use-most-recent --target-org my-scratch
```

