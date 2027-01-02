---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 243264d1042443caedeae3299279ef05eb1e004bfc1b6e6ad1d695ee0c585726
title: agent activate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/agent/cli_reference_agent_activate.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_activate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a588f47d71e176fbfbbb3bbcef32aee03c60b3e139091193605ff9caea38af7f
products:
  - Salesforce Platform
---


# agent activate

Activate an agent in an org.

## Description for agent activate

Activating an agent makes it immediately available to your users. A published agent must be active before you can preview it with the "agent preview" CLI command or VS Code. Agents can have multiple versions; only one version can be active at a time.

If you run the command without the --api-name or --version flags, the command provides a list of agent API names and versions for you to choose from. Use the flags to specify the exact agent and version without being prompted. If you use the --json flag and not --version, then the latest agent version is automatically activated.

The value of the --version flag is always a number, corresponding to the "vX" part of the "BotVersion" metadata in your project. For example, if you have a force-app/main/default/bots/My_Agent/v4.botVersion-meta.xml file in your project, then you activate this version with the "--version 4" flag.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-name` | `-n` | **Type:** Value<br><br>API name of the agent to activate; if not specified, the command provides a list that you choose from. |
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--version` | N/A | **Type:** Value<br><br>Version number of the agent to activate; if not specified, the command provides a list that you choose from. |

## Examples for agent activate

Activate an agent in your default target org by being prompted for both its API name and version:

```shell
sf agent activate
```

Activate version 2 of an agent with API name Resort_Manager in the org with alias "my-org":

```shell
sf agent activate --api-name Resort_Manager --version 2 --target-org my-org
```

