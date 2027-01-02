---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c99bb691518c8ba79692cfad9f304007a2c9efa18a1b1b20cb20dd1e44756c41
title: agent adl delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/agent/cli_reference_agent_adl_delete.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51be04f3ce1d46a1c13e8a3ed059066fe20df6108047d763b03b84e207e38e47
products:
  - Salesforce Platform
---


# agent adl delete

Delete an Agentforce Data Library.

## Description for agent adl delete

Permanently deletes a data library and all associated files and indexing data.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--library-id` | `-i` | **Type:** Value<br>**Required**<br><br>Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD). |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for agent adl delete

Delete a data library:

```shell
sf agent adl delete --library-id 1JDSG000007IbWX4A0 --target-org myOrg
```

