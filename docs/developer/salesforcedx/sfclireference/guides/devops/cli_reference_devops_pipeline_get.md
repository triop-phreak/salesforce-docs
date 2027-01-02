---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c2859d09a302b24a52c4bc26b8f64305a21b55ec291403549e16b3e494485ee
title: devops pipeline get
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_pipeline_get.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_pipeline_get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2d3f9fcf1a05ed6a4874fd7dc5d49d9d5c324d9e9acec00dd0c73b8beda7340
products:
  - Salesforce Platform
---


# devops pipeline get

Get details of a DevOps Center pipeline including its stages, repositories, and connected projects.

## Description for devops pipeline get

Returns full details for a single DevOps Center pipeline: its stages in order, the source code repository and branch associated with each stage, and any connected projects.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--pipeline-id` | `-i` | **Type:** Value<br>**Required**<br><br>ID of the DevOps Center pipeline. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops pipeline get

Get details for a specific pipeline:

```shell
sf devops pipeline get --target-org my-devops-org --pipeline-id 0Do000000000001
```

