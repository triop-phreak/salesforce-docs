---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02994957d6b3e78a24e3fc15aff2d7fe4d36ec0ec7a86a7af692bffc7e123951
title: devops pipeline stage add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_pipeline_stage_add.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_pipeline_stage_add.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0f1f0057474625389cba6aeda25582d7d72e67fccad889f1d8ece44500057be
products:
  - Salesforce Platform
---


# devops pipeline stage add

Add a stage to a DevOps Center pipeline.

## Description for devops pipeline stage add

Inserts an empty stage before the stage specified by `--next-stage-id`. The new stage doesn't include a branch or environment. Configure them separately after you create the stage.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>Name of the pipeline stage, such as Integration, UAT, or Staging. |
| `--next-stage-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the stage that follows the new stage in the pipeline. |
| `--pipeline-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the pipeline where the stage is added. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops pipeline stage add

Add a Development stage before Integration in a specific pipeline.

```shell
sf devops pipeline stage add --target-org my-devops-org --pipeline-id 0XB000000000001 --name "Development" --next-stage-id 0Xc000000000002
```

Add a QA stage before UAT in a specific pipeline.

```shell
sf devops pipeline stage add --target-org my-devops-org --pipeline-id 0XB000000000001 --name "QA" --next-stage-id 0Xc000000000003
```

