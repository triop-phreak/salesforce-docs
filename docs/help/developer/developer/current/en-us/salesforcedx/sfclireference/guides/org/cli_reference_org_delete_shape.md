---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f09f0ab7de96ef738e7d568a0023d83e8d6dd9602450a4b5fd9f96dc8a6b014
title: org delete shape
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_delete_shape.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_delete_shape.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d9fc54649ce175ac98cddca7336847d9c70f8413a111ec7bd7670dcf8885b9a
products:
  - Salesforce Platform
---


# org delete shape

Delete all org shapes for a target org.

## Description for org delete shape

A source org can have only one active org shape. If you try to create an org shape for a source org that already has one, the previous shape is marked inactive and replaced by a new active shape. If you don’t want to create scratch orgs based on this shape, you can delete the org shape.

## Aliases for org delete shape

`force:org:shape:delete`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--no-prompt` | `-p` | **Type:** Boolean<br><br>Don't prompt for confirmation. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org delete shape

Delete all org shapes for the source org with alias SourceOrg:

```shell
sf org delete shape --target-org SourceOrg
```

Delete all org shapes without prompting:

```shell
sf org delete shape --target-org SourceOrg --no-prompt
```

