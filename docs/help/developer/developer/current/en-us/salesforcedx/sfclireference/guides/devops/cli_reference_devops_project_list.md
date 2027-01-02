---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 104ae6ec22a52ee2e7649cadbe8883777c6fd18ed735fc80b8bbf894ca79b87e
title: devops project list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_project_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_project_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94ba03405e6b63aede010882ce1cbdc2c996a9b44ae17d3655f877995a7f2bd5
products:
  - Salesforce Platform
---


# devops project list

List all DevOps Center projects in a Salesforce org.

## Description for devops project list

This command queries the DevopsProject standard object and returns the project Id, Name, and Description for each project found.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops project list

List all DevOps Center projects in an org with alias "my-devops-org":

```shell
sf devops project list --target-org my-devops-org
```

List projects using an org's username:

```shell
sf devops project list --target-org devops-center@example.com
```

