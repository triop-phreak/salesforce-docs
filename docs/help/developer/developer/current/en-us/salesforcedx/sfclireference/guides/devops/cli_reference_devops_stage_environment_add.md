---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee299ee9ae4e095d677e3ca616e00d80203c79df2d525cd1c57f35f48b45b4bc
title: devops stage environment add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_stage_environment_add.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_stage_environment_add.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba02ef57ad3ed0e36d4805a8d5a1d6c0541a7596a617e8da19715fd0b0a66d33
products:
  - Salesforce Platform
---


# devops stage environment add

Add a Salesforce environment to a pipeline stage.

## Description for devops stage environment add

This command triggers an OAuth flow to authenticate the environment. A browser window opens automatically for you to log in.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--environment-name` | `-e` | **Type:** Value<br>**Required**<br><br>Name of the environment. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--no-browser` | N/A | **Type:** Boolean<br><br>Don't auto-open the browser for OAuth authentication. The redirect URL is printed for manual use. |
| `--org-type` | N/A | **Type:** Value<br>**Required**<br>**Valid Values:** `Production`, `Sandbox`<br><br>Type of the Salesforce org. Valid values: Production, Sandbox. |
| `--pipeline-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the pipeline that contains the stage. |
| `--stage-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the pipeline stage. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops stage environment add

Add a production environment to a stage using its ID:

```shell
sf devops stage environment add --target-org my-devops-org --stage-id 0Xp000000000001 --environment-name Production_Org --org-type Production
```

