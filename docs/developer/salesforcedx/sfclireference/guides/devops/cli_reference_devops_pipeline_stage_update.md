---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbc8c30d503a63f5b998d998bda4f8a1c3aff7d3e3f66bd6a7cb7cce9db77ee5
title: devops pipeline stage update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_pipeline_stage_update.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_pipeline_stage_update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c27230dfe02aec8f2db1241a1d57bd4dbca29835955dd7a39a9180d9d2b9da82
products:
  - Salesforce Platform
---


# devops pipeline stage update

Update a DevOps Center pipeline stage.

## Description for devops pipeline stage update

Updates the name of a pipeline stage.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>New name for the pipeline stage. |
| `--stage-id` | `-s` | **Type:** Value<br>**Required**<br><br>ID of the pipeline stage to update. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops pipeline stage update

Rename a pipeline stage.

```shell
sf devops pipeline stage update --target-org my-devops-org --stage-id 1QV000000000001 --name "Integration"
```

