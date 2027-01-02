---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5a9f2e4433d28cdf3bb49a35dd76f26498203892b4f3c57aac9df9e359f1879
title: org resume scratch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_resume_scratch.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_resume_scratch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e288e2637f7434fb4639f21cfb7c39363af11829ffc3ec0753a4d47613aa2f3
products:
  - Salesforce Platform
---


# org resume scratch

Resume the creation of an incomplete scratch org.

## Description for org resume scratch

When the original "sf org create scratch" command either times out or is run with the --async flag, it displays a job ID.

Run this command by either passing it a job ID or using the --use-most-recent flag to specify the most recent incomplete scratch org.

## Aliases for org resume scratch

`env:resume:scratch`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br><br>Job ID of the incomplete scratch org create that you want to resume.<br><br>The job ID is the same as the record ID of the incomplete scratch org in the ScratchOrgInfo object of the Dev Hub.<br><br>The job ID is valid for 24 hours after you start the scratch org creation. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--use-most-recent` | `-r` | **Type:** Boolean<br><br>Use the job ID of the most recent incomplete scratch org. |
| `--wait` | `-w` | **Type:** Value<br><br>Number of minutes to wait for the scratch org to be ready.<br><br>If the command continues to run after the wait period, the CLI returns control of the terminal window to you and returns the job ID. To resume checking the scratch creation, rerun this command. |

## Examples for org resume scratch

Resume a scratch org create with a job ID:

```shell
sf org resume scratch --job-id 2SR3u0000008fBDGAY
```

Resume your most recent incomplete scratch org:

```shell
sf org resume scratch --use-most-recent
```

