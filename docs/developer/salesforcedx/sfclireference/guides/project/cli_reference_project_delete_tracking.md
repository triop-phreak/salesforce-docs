---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bc35851b54fc56a7c76c40de314c6ad3ef0c117e46e46d39f506911a0ca94fe
title: project delete tracking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_delete_tracking.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_delete_tracking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4a816f2fc3ac9c976d8244d145099115466cfd7946ec4a9005c957b054a146e
products:
  - Salesforce Platform
---


# project delete tracking

Delete all local source tracking information.

## Description for project delete tracking

WARNING: This command deletes or overwrites all existing source tracking files. Use with extreme caution.

Deletes all local source tracking information. When you next run 'project deploy preview', Salesforce CLI displays all local and remote files as changed, and any files with the same name are listed as conflicts.

## Aliases for project delete tracking

`force:source:tracking:clear`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--no-prompt` | `-p` | **Type:** Boolean<br><br>Don't prompt for source tracking override confirmation. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for project delete tracking

Delete local source tracking for the org with alias "my-scratch":

```shell
sf project delete tracking --target-org my-scratch
```

