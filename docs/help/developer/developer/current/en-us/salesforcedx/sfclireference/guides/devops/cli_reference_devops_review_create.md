---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40aee8927cbb07bf990d94994d8bcc13c91dad30cc08ae341bc623d595078f88
title: devops review create
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_review_create.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_review_create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32158b684522116db1b45560ca05399a453ae85568653035b8fb16ec22be97c5
products:
  - Salesforce Platform
---


# devops review create

Create a pull request for a work item branch.

## Description for devops review create

Creates a pull request via the Salesforce DevOps Center API, using the VCS credentials stored in the org. Works with GitHub and Bitbucket without requiring local VCS authentication.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--work-item-id` | `-w` | **Type:** Value<br><br>ID of the work item. |
| `--work-item-name` | `-n` | **Type:** Value<br><br>Name of the work item, such as WI-000001. |

## Examples for devops review create

Create a pull request for a work item.

```shell
sf devops review create --target-org my-devops-org --work-item-name WI-000001
```

Create a pull request using the work item ID.

```shell
sf devops review create --target-org my-devops-org --work-item-id 0Wx000000000001
```

