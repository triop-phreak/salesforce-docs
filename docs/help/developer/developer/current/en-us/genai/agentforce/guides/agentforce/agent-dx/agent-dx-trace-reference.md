---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f96eb875049c6dbad74c4b27c8d63e0bdfdee66a1052899ce171263dab47360
title: Salesforce CLI agent trace Command Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-trace-reference.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-trace-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81bb4306799f93bfaaf75840541568555985b31f91954b6d60932ef1f4980cb7
products:
  - Agentforce
---
# Salesforce CLI agent trace Command Reference

When you run an agent preview conversation (either interactive or programmatic), trace files are recorded and saved in your local DX project. Each customer utterance and agent response of a conversation creates trace data. Analyze the trace data to observe, monitor, investigate, and troubleshoot agent events and behavior.

This table lists the Salesforce CLI `agent trace` commands.

| Command                                     | Description                                                                          |
| :------------------------------------------ | :----------------------------------------------------------------------------------- |
| [`agent trace delete`](#agent-trace-delete) | Delete trace files from an agent preview session.                                    |
| [`agent trace list`](#agent-trace-list)     | List the available trace files that were recorded during all agent preview sessions. |
| [`agent trace read`](#agent-trace-read)     | Read trace files from an agent preview session.                                      |

## agent trace delete

Remove trace files from your local DX project. Use this command to clean up traces you no longer need. By default, the command previews what it will delete and asks you to confirm. With no filters, it targets every trace file for all agents and sessions.

This example deletes traces older than 24 hours for one agent, without a confirmation prompt:

```shell
sf agent trace delete --agent My_Agent --older-than 24h --no-prompt
```

- `--agent` limits deletion to traces from the agent with this API name. Use the name that you used to start the preview session, either an authoring bundle name or a published agent API name.
- `--older-than` deletes only files older than the duration you specify. Use a number followed by a unit: `m` (minutes), `h` (hours), `d` (days), or `w` (weeks). For example, `7d` or `2w`.
- `--no-prompt` skips the confirmation and deletes immediately. Omit this flag to review the list first.

To delete the traces from one session, use `--session-id <SESSION_ID>` instead.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_trace_delete.html).

## agent trace list

List the trace files recorded during agent preview sessions. Use this command to find the session you want to investigate before you run `agent trace read`. Each row in the output is one trace file, which corresponds to one session. With no flags, the command lists every trace file for all agents and sessions.

This example lists traces for one agent that were recorded on or after April 20, 2026:

```shell
sf agent trace list --agent My_Agent --since 2026-04-20
```

- `--agent` limits results to traces from the agent with this API name, either an authoring bundle name or a published agent API name.
- `--since` lists only traces recorded on or after the date you specify. Use an ISO 8601 date (`2026-04-20`) or date-time (`2026-04-20T14:00:00Z`). A date without a time is read as midnight UTC. You can copy a value from the `Recorded At` column of the table output.

To list traces for a single session, use `--session-id <SESSION_ID>`. To get JSON output for scripting, add `--json`.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_trace_list.html).

## agent trace read

Display the trace data for one agent preview session so you can investigate agent behavior and troubleshoot problems. The `--session-id` flag is required. To find a session ID, run `agent trace list`.

This example shows the routing decisions for the first turn of a session:

```shell
sf agent trace read --session-id <SESSION_ID> --format detail --dimension routing --turn 1
```

- `--session-id` (required) identifies the session to read.
- `--format` controls how much detail the command returns. Valid values are:
  - `summary` (default) gives a per-turn account of topic routing, actions, and the agent's reply.
  - `detail` focuses on one dimension of the trace. It requires `--dimension`.
  - `raw` returns the unprocessed trace JSON, which is useful for custom analysis.
- `--dimension` selects what `--format detail` shows. Valid values are:
  - `actions` shows the actions the agent ran, including names, inputs, outputs, and latency.
  - `grounding` shows the LLM's reasoning steps behind its action choices.
  - `routing` shows how and why the agent moved between subagents.
  - `errors` shows every error collected across the session.
- `--turn` limits output to one turn. Turns start at 1.

To see a summary of every turn, run the command with only `--session-id`. To see all errors in a session, use `--format detail --dimension errors`.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_trace_read.html).
