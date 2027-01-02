---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1efc34658540696dc8db35580ab95b76ea30460804767306a3f1b60a1e7eefc
title: apex trace list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/apex/cli_reference_apex_trace_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_apex_trace_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 267b3c9c4485facc155bd8b5fb98d0e5a59f1158df0c92881c16e3b0c740157e
products:
  - Salesforce Platform
---


# apex trace list

List trace flags in your org.

## Description for apex trace list

Display a list of active and recently expired trace flags in your org org. Trace flags control debug logging for a specific user, Apex class, or Apex trigger. Use the "apex trace create" CLI command to create a trace flag.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for apex trace list

List all trace flags in your default org:

```shell
sf apex trace list
```

List trace flags for an org with alias "my-org":

```shell
sf apex trace list --target-org my-org
```

