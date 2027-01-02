---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7521f5e86362f742b888452001293018d8c8d44e487fd4c94cde0c7d55b9a33f
title: devops stage branch delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_stage_branch_delete.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_stage_branch_delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b039f0bde4a0eb8449987470d6ab44ac0ff9b3c397416b6d63dc1c2b852ef228
products:
  - Salesforce Platform
---


# devops stage branch delete

Delete the source code repository branch associated with a pipeline stage.

## Description for devops stage branch delete

Removes the branch linked to the specified pipeline stage. Because branches are configured from right to left (a stage can have a branch only after the stage to its right does), removing a branch also removes the branches from all upstream stages (to the left) in the pipeline, keeping it in a valid state. The branch records in the repository are not deleted; only their association with the stages is removed. The stage must belong to an inactive pipeline.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--pipeline-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the pipeline that contains the stage. Used to verify the pipeline is inactive before deleting. |
| `--stage-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the pipeline stage whose branch you want to delete. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops stage branch delete

Delete the branch associated with a pipeline stage:

```shell
sf devops stage branch delete --target-org my-devops-org --pipeline-id 0Xo000000000001 --stage-id 0Xp000000000001
```

