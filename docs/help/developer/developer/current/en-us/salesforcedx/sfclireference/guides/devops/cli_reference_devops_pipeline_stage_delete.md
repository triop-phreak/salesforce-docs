---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8beb39ff08dd462b5db5465e79f5c6dbf468eb86a8d08a0ca296d7a14efc03d
title: devops pipeline stage delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_pipeline_stage_delete.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_pipeline_stage_delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2dc74b7c079ae828284efe9ade498ab6e65630a11d2a5d91db8dc6debe185d3
products:
  - Salesforce Platform
---


# devops pipeline stage delete

Delete a stage from a DevOps Center pipeline.

## Description for devops pipeline stage delete

Deletes the specified stage from the pipeline. If the stage sits between two other stages, the predecessor stage is automatically re-linked to the successor so the pipeline chain stays intact.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--pipeline-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the pipeline that contains the stage. |
| `--stage-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the stage to delete. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops pipeline stage delete

Delete a stage from a pipeline:

```shell
sf devops pipeline stage delete --target-org my-devops-org --pipeline-id 0XB000000000001 --stage-id 0Xc000000000002
```

