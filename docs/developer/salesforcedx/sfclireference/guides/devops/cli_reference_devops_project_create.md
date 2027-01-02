---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed0a6a064d6e421cb9ce86fa9020f321b8602780d0ce4f99b3bd8e49206303f1
title: devops project create
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_project_create.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_project_create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 675e82944a090f3db5d79a82dda264fafe9662d70a586b77ba6519c86eecfc70
products:
  - Salesforce Platform
---


# devops project create

Create a DevOps Center project in a DevOps Center org.

## Description for devops project create

Creates a new DevOps Center project with the specified name and optional description.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--description` | `-d` | **Type:** Value<br><br>Description of the new project; if not specified, the description is blank. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>Name of the new DevOps Center project. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops project create

Create a new DevOps Center project in the specified org.

```shell
sf devops project create --target-org my-devops-org --name "MyApp Release"
```

Create a project with a name and description.

```shell
sf devops project create --target-org my-devops-org --name "Platform Update" --description "Platform services update"
```

