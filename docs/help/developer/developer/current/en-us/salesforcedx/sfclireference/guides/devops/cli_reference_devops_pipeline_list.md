---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68da4a2246652d4d24d9dca0b31f5c1a354b9c34f7f6dc17197501c1d1e11fd3
title: devops pipeline list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_pipeline_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_pipeline_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40716d6b5832e69128f51bb487b285139e96dcbaaa1fc74c70bd92012a9c74fa
products:
  - Salesforce Platform
---


# devops pipeline list

List DevOps Center pipelines with their stages, repositories, and connected projects.

## Description for devops pipeline list

Returns all DevOps Center pipelines in the org, including each pipeline's stages (in order), source code repository information per stage, and any connected projects.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops pipeline list

List all pipelines in the org:

```shell
sf devops pipeline list --target-org my-devops-org
```

