---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 536a7032be682139315b071c21ef2f37fbc8339fcb05d2544f87a888187b22b0
title: devops stage environment delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_stage_environment_delete.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_stage_environment_delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03b7d951033553e72147e3e74f44c61890e3f3fcc13339beab2ce33442e7ab38
products:
  - Salesforce Platform
---


# devops stage environment delete

Delete an environment from a DevOps Center pipeline stage.

## Description for devops stage environment delete

Removes the specified environment from the pipeline stage. The environment must belong to an inactive pipeline.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--environment-id` | `-e` | **Type:** Value<br>**Required**<br><br>ID of the environment to delete. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--pipeline-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the pipeline. Used to verify the pipeline is inactive before deleting. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops stage environment delete

Delete an environment:

```shell
sf devops stage environment delete --target-org my-devops-org --pipeline-id 0XB000000000001 --environment-id 0Xe000000000001
```

