---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94149a3b03262808c2f9cebcc6f9ca5e00208682682717711e2caf7f18912f5f
title: agent adl list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/agent/cli_reference_agent_adl_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8afe74a8f4d29e822543e4ec4e1b512cd29db12ca2cad0c3434d04b374827e9e
products:
  - Salesforce Platform
---


# agent adl list

List Agentforce Data Libraries in an org.

## Description for agent adl list

Returns all data libraries in the target org, including their source type, status, and library ID.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--source-type` | N/A | **Type:** Value<br>**Valid Values:** `sfdrive`, `knowledge`, `retriever`<br><br>Filter by source type: sfdrive, knowledge, or retriever. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for agent adl list

List all data libraries in the default target org:

```shell
sf agent adl list --target-org myOrg
```

List data libraries and output as JSON:

```shell
sf agent adl list --target-org myOrg --json
```

