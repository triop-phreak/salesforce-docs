---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46c7eb45d4d9fbda516530006aa1eafc60e915b25193604845ab9e2483eeee89
title: agent adl file delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/agent/cli_reference_agent_adl_file_delete.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_file_delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f16d91d98eecd391944734de3cbde8ead960b684c6d70bda4f85ef3494138e8
products:
  - Salesforce Platform
---


# agent adl file delete

Delete a file from an Agentforce Data Library.

## Description for agent adl file delete

Permanently removes a file from an SFDRIVE data library and triggers re-indexing of the search index.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--file-id` | N/A | **Type:** Value<br>**Required**<br><br>ID of the file to delete (AiGroundingFileRef record ID). |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--library-id` | `-i` | **Type:** Value<br>**Required**<br><br>Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD). |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for agent adl file delete

Delete a file from a data library:

```shell
sf agent adl file delete --library-id 1JDSG000007IbWX4A0 --file-id a1B2C3D4E5F6G7H8I9 --target-org myOrg
```

