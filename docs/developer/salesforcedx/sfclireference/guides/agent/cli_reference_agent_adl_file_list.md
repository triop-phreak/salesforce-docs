---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b9d40cd2bc7da3ebce1e11bb57c06e9d702f4e24eb8559696e5ed7dac644343
title: agent adl file list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/agent/cli_reference_agent_adl_file_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_file_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e29a9f2a26ec9b2f41c02259a26098000dcc44eb3af21919b868a9521ea48bb
products:
  - Salesforce Platform
---


# agent adl file list

List files in an Agentforce Data Library.

## Description for agent adl file list

Returns the list of files in an SFDRIVE library including file name, size, and creation date.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--library-id` | `-i` | **Type:** Value<br>**Required**<br><br>Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD). |
| `--offset` | N/A | **Type:** Value<br><br>Number of files to skip before returning results (for pagination). |
| `--page-size` | N/A | **Type:** Value<br>**Default value:** `50`<br><br>Number of files to return per page (1-200, default 50). |
| `--status` | N/A | **Type:** Value<br>**Valid Values:** `uploaded`, `indexing`, `indexed`, `index_failed`, `deleting`, `delete_failed`<br><br>Filter files by indexing status. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for agent adl file list

List files in a data library:

```shell
sf agent adl file list --library-id 1JDSG000007IbWX4A0 --target-org myOrg
```

List files and output as JSON:

```shell
sf agent adl file list --library-id 1JDSG000007IbWX4A0 --target-org myOrg --json
```

