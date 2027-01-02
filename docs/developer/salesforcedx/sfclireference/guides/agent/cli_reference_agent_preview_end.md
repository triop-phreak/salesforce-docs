---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 578c0df03520d938730c64d9c48683105ef14a41df64902224b125dcc94b7ba8
title: agent preview end
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/agent/cli_reference_agent_preview_end.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_preview_end.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11547a1d0d098efce4faa2f13376ebb62c18af13c2de18535e0703011f47b606
products:
  - Salesforce Platform
---


# agent preview end

End an existing programmatic agent preview session and get trace location.

## Description for agent preview end

You must have previously started a programmatic agent preview session with the "agent preview start" command to then use this command to end it. This command also displays the local directory where the session trace files are stored.

The original "agent preview start" command outputs a session ID which you then use with the --session-id flag of this command to end the session. You don't have to specify the --session-id flag if an agent has only one active preview session. You must also use either the --authoring-bundle or --api-name flag to specify the API name of the authoring bundle or the published agent, respectively. To find either API name, navigate to your package directory in your DX project. The API name of an authoring bundle is the same as its directory name under the "aiAuthoringBundles" metadata directory. Similarly, the published agent's API name is the same as its directory name under the "Bots" metadata directory.

Use the --all flag to end all active preview sessions at once. You can combine --all with --api-name or --authoring-bundle to end only sessions for a specific agent, or use --all on its own to end every session across all agents in the project.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--all` | N/A | **Type:** Boolean<br><br>End all active preview sessions. Combine with --api-name or --authoring-bundle to limit to a specific agent, or use with only --target-org to end sessions for all agents found in the local session cache. Requires --target-org. |
| `--api-name` | `-n` | **Type:** Value<br><br>API name of the activated published agent you want to preview. |
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--authoring-bundle` | N/A | **Type:** Value<br><br>API name of the authoring bundle metadata component that contains the agent's Agent Script file. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--no-prompt` | `-p` | **Type:** Boolean<br><br>Don't prompt for confirmation before ending sessions. Has an effect only when used with --all. |
| `--session-id` | N/A | **Type:** Value<br><br>Session ID outputted by "agent preview start". Not required when the agent has exactly one active session. Run "agent preview sessions" to see the list of all sessions. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for agent preview end

End a preview session of a published agent by specifying its session ID and API name; use the default org:

```shell
sf agent preview end --session-id <SESSION_ID> --api-name My_Published_Agent
```

Similar to previous example, but don't specify a session ID; you get an error if the published agent has more than one active session. Use the org with alias "my-dev-org":

```shell
sf agent preview end --api-name My_Published_Agent --target-org my-dev-org
```

End a preview session of an agent using its authoring bundle API name; you get an error if the agent has more than one active session.

```shell
sf agent preview end --authoring-bundle My_Local_Agent
```

End all active preview sessions for a specific agent without prompting:

```shell
sf agent preview end --all --authoring-bundle My_Local_Agent --target-org <target_org> --no-prompt
```

End all active preview sessions across every agent in the local session cache for an org:

```shell
sf agent preview end --all --target-org <target_org>
```

