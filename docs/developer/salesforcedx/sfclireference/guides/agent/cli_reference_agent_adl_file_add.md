---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 861e805cd5480120dea32a500006ae6c2f1db53397cd00a15ea5ef739faf5eb3
title: agent adl file add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/agent/cli_reference_agent_adl_file_add.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_file_add.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aafa62968986aac144d4247c99fe9a664cfffd71a27fb09a010f38e3f696c8a2
products:
  - Salesforce Platform
---


# agent adl file add

Add files to an existing Agentforce Data Library.

## Description for agent adl file add

Adds one or more files to an existing SFDRIVE data library and triggers SearchIndex re-hydration. This is the day-2 operation for adding files to an already-provisioned library.

Adds files to an existing READY library. Unlike `sf agent adl upload`, this does NOT create new downstream Data Cloud assets — it appends files to the existing SearchIndex and triggers re-indexing.

Constraints: at least 1 file required, no duplicate file names in a batch, maximum 1000 files per library.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--library-id` | `-i` | **Type:** Value<br>**Required**<br><br>Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD). |
| `--path` | `-f` | **Type:** Value<br>**Required**<br><br>Path to file(s) to add. Specify multiple times for batch upload. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for agent adl file add

Add a file to an existing library:

```shell
sf agent adl file add -i 1JDSG000007IbWX4A0 --path ./docs/new-guide.pdf --target-org myOrg
```

Add multiple files:

```shell
sf agent adl file add -i 1JDSG000007IbWX4A0 --path ./docs/guide.pdf --path ./docs/faq.txt --target-org myOrg
```

