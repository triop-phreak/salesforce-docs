---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 879000690a8e34ff5c19f15644c4d7d2a3c9b54f73154fc1b932290ddfd179aa
title: org create agent-user
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_create_agent-user.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_create_agent-user.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b88182ce4529da51f7c76d16dec1ab4ee5828473e8ad0b815cc4c0a878b99eb1
products:
  - Salesforce Platform
---


# org create agent-user

Create the default Salesforce user that is used to run an agent.

## Description for org create agent-user

You specify this user in the agent's Agent Script file using the "default_agent_user" parameter in the "config" block.

By default, this command:

<ul><li>Generates a user called "Agent User" with a globally unique username. Use flags to change these default names.</li><li>Sets the user's email to the new username.</li><li>Assigns the user the "Einstein Agent User" profile.</li><li>Assigns the user these required permission sets: AgentforceServiceAgentBase, AgentforceServiceAgentUser,</li></ul>

EinsteinGPTPromptTemplateUser

<ul><li>Checks that the user licenses required by the profile and permission sets are available in your org.</li></ul>

The generated user doesn't have a password. You can’t log into Salesforce using the agent user's username. Only

Salesforce users with admin permissions can view or edit an agent user in Setup.

To assign additional permission sets or licenses after the user was created, use the "org assign permset" or "org assign

permsetlicense" commands.

When the command completes, it displays a summary of what it did, including the new agent user's username and ID, the

available licenses associated with the Einstein Agent User profile, and the profile and permission sets assigned to the

agent user.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--base-username` | N/A | **Type:** Value<br><br>Base username pattern. A unique ID is appended to ensure global uniqueness of the usename.<br><br>Specify a base username in email format, such as "service-agent@corp.com". The command then appends a 12-character<br><br>globally unique ID (GUID) to the name before the "@" sign, which ensures that the username is globally unique across all<br><br>Salesforce orgs and sandboxes.<br><br>For example, if you specify "service-agent@corp.com", then the username might be "service-agent.a1b2c3d4e5f6@corp.com".<br><br>If not specified, the command auto-generates the username using this pattern: "agent.user.&lt;GUID&gt;@your-org-domain.com". |
| `--first-name` | N/A | **Type:** Value<br>**Default value:** `Agent`<br><br>First name for the agent user. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--last-name` | N/A | **Type:** Value<br>**Default value:** `User`<br><br>Last name for the agent user. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org create agent-user

Create an agent user with an auto-generated username; create the user in the org with alias "myorg":

```shell
sf org create agent-user --target-org myorg
```

Create an agent user by specifying a base username pattern; to make the username unique, the command appends a unique

```shell
identifier:
```

```shell
sf org create agent-user --base-username service-agent@corp.com --target-org myorg
```

Create an agent user with an auto-generated username but the custom name "Service Agent"; create the user in your

```shell
default org:
```

```shell
sf org create agent-user --first-name Service --last-name Agent
```

