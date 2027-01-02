---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4391b3c25791d8e2bdd0359594708f9c7e1a9fc1d9f69dba692ecb850006fa3e
title: devops promotion validate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_promotion_validate.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_promotion_validate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9229c55be4c1cfd169b3db09ed426012f33671bc43114eae7a718edcb1f0030
products:
  - Salesforce Platform
---


# devops promotion validate

Validate work item promotion for a pipeline stage.

## Description for devops promotion validate

Validates whether the specified work items can be promoted to the target pipeline stage. Checks for VCS and object permission errors before a promotion is attempted.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--target-stage-id` | `-t` | **Type:** Value<br>**Required**<br><br>ID of the target pipeline stage to validate promotion to. |
| `--work-item-id` | `-i` | **Type:** Value<br>**Required**<br><br>ID of a work item to validate for promotion. Specify multiple times for multiple work items. |

## Examples for devops promotion validate

Validate promotion of a work item to a target stage:

```shell
sf devops promotion validate --target-org my-devops-org --target-stage-id 1QV000000000001 --work-item-id 1fk000000000001
```

Validate promotion of multiple work items:

```shell
sf devops promotion validate --target-org my-devops-org --target-stage-id 1QV000000000001 --work-item-id 1fk000000000001 --work-item-id 1fk000000000002
```

