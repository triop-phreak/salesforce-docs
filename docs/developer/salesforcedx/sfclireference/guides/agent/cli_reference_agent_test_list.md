---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8aa5d80861ed7fce84e3933fb0dd19373015828ad7a8063e7ac6a846e56dcb49
title: agent test list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/agent/cli_reference_agent_test_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_test_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 409324f96b9605cf72871bd2b101486855016e24fd273adcb0c9622cd83851e9
products:
  - Salesforce Platform
---


# agent test list

List the available agent tests in your org.

## Description for agent test list

The command outputs a table with the name (API name) of each test along with its unique ID, type ('agentforce-studio' or 'testing-center'), and the date it was created in the org.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for agent test list

List the agent tests in your default org:

```shell
sf agent test list
```

List the agent tests in an org with alias "my-org""

```shell
sf agent test list --target-org my-org
```

