---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4ac17ee80581fcd2836d09c8af089237cf9196a419990a397942f41401a0fb5
title: org create shape
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_create_shape.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_create_shape.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 304027b5ef0bcbf89a204a98dd1351026f746dc40dbff5d313101ea3b1523496
products:
  - Salesforce Platform
---


# org create shape

Create a scratch org configuration (shape) based on the specified source org.

## Description for org create shape

Scratch org shapes mimic the baseline setup (features, limits, edition, and Metadata API settings) of a source org without the extraneous data and metadata.

Run "sf org list shape" to view the available org shapes and their IDs.

To create a scratch org from an org shape, include the "sourceOrg" property in the scratch org definition file and set it to the org ID of the source org. Then create a scratch org with the "sf org create scratch" command.

## Aliases for org create shape

`force:org:shape:create`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org create shape

Create an org shape for the source org with alias SourceOrg:

```shell
sf org create shape --target-org SourceOrg
```

