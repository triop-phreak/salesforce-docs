---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b3d66dd32538218c6ac425e39d292d1d189f3c4ae7a74e363a2ade8ebf95374
title: org list shape
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_list_shape.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_list_shape.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f26d0dd27b19e04dc187b4dad3efeefc32a292bec78fe2c987f4b02d3f94d4a9
products:
  - Salesforce Platform
---


# org list shape

List all org shapes you’ve created.

## Description for org list shape

The output includes the alias, username, and ID of the source org, the status of the org shape creation, and more. Use the org ID to update your scratch org configuration file so you can create a scratch org based on this org shape.

## Aliases for org list shape

`force:org:shape:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |

## Examples for org list shape

List all org shapes you've created:

```shell
sf org list shape
```

List all org shapes in JSON format and write the output to a file:

```shell
sf org list shape --json > tmp/MyOrgShapeList.json
```

