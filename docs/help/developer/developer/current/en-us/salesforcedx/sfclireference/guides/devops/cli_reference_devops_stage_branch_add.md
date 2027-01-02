---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15db93fecd3da3b6ba72819e4ef9d188fa6c419a7cc98ef4349b138c3200fdbb
title: devops stage branch add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_stage_branch_add.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_stage_branch_add.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ebe6f05a0b521f7a5352a1c0a45434570ca8ae572c60997f25a1e65086d0307
products:
  - Salesforce Platform
---


# devops stage branch add

Add a source code repository branch to a pipeline stage.

## Description for devops stage branch add

By default, the branch must exist in the repository. Use --create-vcs-branch to create a branch if it doesn't exist.

Each pipeline stage supports only one branch. Adding a branch replaces any existing branch linked to the pipeline stage.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--branch-name` | `-b` | **Type:** Value<br>**Required**<br><br>Name of the repository branch to assign to the stage. |
| `--create-vcs-branch` | N/A | **Type:** Boolean<br><br>Create the branch in the remote repository if it doesn't already exist. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--pipeline-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the pipeline that contains the stage. |
| `--stage-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the pipeline stage to associate the branch with. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops stage branch add

Add an existing branch to a stage:

```shell
sf devops stage branch add --target-org my-devops-org --pipeline-id 0Xo000000000001 --stage-id 0Xp000000000001 --branch-name main
```

Create and add a branch to a pipeline stage:

```shell
sf devops stage branch add --target-org my-devops-org --pipeline-id 0Xo000000000001 --stage-id 0Xp000000000002 --branch-name integration --create-vcs-branch
```

