---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa53033e2f2b6740e1c04d529b0c09e48932708981ad278d7f30cd03499a382d
title: devops pipeline project delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_pipeline_project_delete.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_pipeline_project_delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c40338c9fb8c7643be71f32d9ba65fd72242e91365136e974c91658023c34ec
products:
  - Salesforce Platform
---


# devops pipeline project delete

Remove a DevOps Center project's connection to a pipeline.

## Description for devops pipeline project delete

Deletes the junction record that connects the project to the pipeline. The project itself is not deleted.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--pipeline-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the pipeline. |
| `--project-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the DevOps Center project. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops pipeline project delete

Remove a project from a pipeline using the project ID and pipeline ID.

```shell
sf devops pipeline project delete --target-org my-devops-org --pipeline-id 0XB000000000001 --project-id 0Hn000000000001
```

