---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd9f932835231b46f9ce8ce9900f2dafe68d872675562d788f7852d13e9175c8
title: agent adl status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/agent/cli_reference_agent_adl_status.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 760d8c5d304e72b94e6586f301f998b92c1e0540f80c12bda84210cdf98b872e
products:
  - Salesforce Platform
---


# agent adl status

Get indexing status of an Agentforce Data Library.

## Description for agent adl status

Returns the current indexing status including stage details (DATA_STREAM, DATA_LAKE_OBJECT, DATA_MODEL_OBJECT, SEARCH_INDEX, RETRIEVER) and any errors.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--include-artifacts` | N/A | **Type:** Boolean<br><br>Resolve DC asset artifacts (DataStream, DLO, DMO, SearchIndex, Retriever) with entity IDs and names on each stage. Slower — requires additional queries. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--library-id` | `-i` | **Type:** Value<br>**Required**<br><br>Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD). |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for agent adl status

Get status of a data library:

```shell
sf agent adl status --library-id 1JDSG000007IbWX4A0 --target-org myOrg
```

