---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6cea4e7a22ad05e37ed366d2eae5c0a11bb64d1466719f35f20d3aa07b3af81e
title: "Agent Fabric: Agent Operations Features Release Notes"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/agent-fabric/agent-fabric-agent-operations-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/agent-fabric/agent-fabric-agent-operations-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 33c88b1b30f28ca83ca0734871ae6886decfd07c7fd79ba7cc085f86923d9146
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Agent Fabric: Agent Operations Features Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe new and changed Agent Fabric features for MCP Bridge, A2A Bridge, agent
brokers and agent networks, agent evaluations, headless MuleSoft (including MuleSoft Agent and the
MuleSoft MCP Server and tooling), alerts, and connections with external systems such as Slack,
Claude, and Microsoft Teams.

To see fixed issues and the full release history, see
[Agent Fabric Release Notes](https://docs.mulesoft.com/release-notes/agent-fabric/agent-fabric-release-notes).

## December 4, 2026

- You can now use Anthropic and Amazon Bedrock Anthropic models in agent networks. Add an LLM
  connection for each provider in the agent network YAML file, and set `kind` to `Anthropic` or
  `BedrockAnthropic` in the Agent Script (`.agent`) file. Supported models are Claude 4.7 or newer.

  For more information, see
  [Large Language Models](https://docs.mulesoft.com/agent-network/latest/agent-network-overview#llm-support),
  [Agent Network YAML Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference), and
  [LLM Configuration: Anthropic and Bedrock Anthropic](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference#llm-configuration-anthropic-and-bedrock-anthropic).

- You can now use the handoff node in Agent Script (`.agent`) files to call a downstream A2A agent
  without an LLM and pass the agent’s complete response to later nodes. When the downstream agent
  requests input or authorization, the handoff node pauses the graph, relays the agent’s message to
  the client unchanged, and resumes the same downstream task when the client replies.

  For more information, see
  [Handoff Node](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference#handoff-node).

- This release includes new tools and updates to the MuleSoft Platform MCP Server, including new
  tools to manage scanners and search MuleSoft documentation and known issues.

  For more information, see
  [MuleSoft MCP Server Release Notes](https://docs.mulesoft.com/mulesoft-mcp-server/mulesoft-mcp-server-release-notes).

- When you create an MCP server in MCP Bridge from an OAS 3.1 or 3.2 API, operations defined in
  `additionalOperations` now appear disabled with an explanation, and you can’t publish them as MCP
  tools. Supported methods, including `QUERY`, aren’t affected.

- MCP Bridge supports up to 50 tools for each MCP server and a spec size of up to 1 MB, including
  the input and output schemas of the tools.

  For more information, see
  [Create MCP Servers with MCP Bridge](https://docs.mulesoft.com/agent-fabric/services-create-mcp-server).

## November 16, 2026

- You can now deploy agent networks (version 2.0 only) on Hyperforce.

- You can now use the agent network YAML file to configure a TLS context for an agent broker and
  connection proxy-to-upstream connections to use mutual TLS (mTLS). For more information, see
  [Agent Network YAML Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference).

## November 9, 2026

- MCP Bridge now supports APIs defined with OpenAPI Specification (OAS) 3.1 and 3.2, including
  `QUERY` operations, which you can select, edit, and publish as MCP tools.

- You can now turn structured content on or off for each tool in MCP Bridge by using the **Enable
  structured content** option when you edit the tool. Tool details now show the input and output
  schema for each tool.

- When you create or edit an MCP server in MCP Bridge, it now applies the latest available version
  of each MCP policy.

- MCP Bridge now publishes MCP server assets to Exchange as stable versions, instead of development
  versions. Each time you edit an MCP server, MCP Bridge publishes a new patch version of the asset
  instead of overwriting the existing version.

- MCP Bridge now uses the API name as the default tool name prefix for federated APIs, instead of
  the API instance name. You can edit the prefix at the API level to apply it to all tools.

## October 27, 2026

- You can now configure parallel tool execution for agent networks in Agent Script (.agent) files.
  Enable `parallel_tool_execution` to run independent tool calls planned by a subagent or
  orchestrator concurrently, which can reduce response time. Set a default in the config block or
  override the setting for an individual node in its reasoning block. You can also use a runtime
  expression for a node-level setting.

  For more information, see
  [Parallel Tool Execution](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference#parallel-tool-execution).

## October 22, 2026

- You can now create an A2A bridge for Microsoft Copilot Studio agents to make a non-A2A agent
  A2A-compliant so that Agent Fabric can discover, govern, and orchestrate it alongside native A2A
  agents.

  For more information, see
  [Make an Agent A2A-Compliant](https://docs.mulesoft.com/agent-fabric/services-create-a2a-bridge).

- When you apply an Amazon API Gateway policy from agentic tools through the Platform MCP server,
  you can now scope it to a path, an HTTP method, or an operation, which combines a path and a
  method. The agent shows the scopes that the policy supports and asks which scope and target you
  want. The policy details it returns now include the scope each policy applies to.

- MuleSoft Agent now returns catalog and governance assets from child business groups for users in
  the root business group.

- MuleSoft Agent in Slack and Microsoft Teams now takes fewer steps to answer, so responses arrive
  faster. In Microsoft Teams, answers now appear as they’re generated instead of all at once.

- MuleSoft Agent in Slack and Microsoft Teams now supports GraphQL and the additional tools
  available in the embedded MuleSoft Agent.

## October 21, 2026

- You can now deploy your agent network locally and test each broker through an Agent-to-Agent (A2A)
  chat interface directly from Anypoint Code Builder. Use local deployments to iterate on your agent
  network without publishing or deploying it.

  For more information, see
  [Deploy and Test Agent Networks Locally](https://docs.mulesoft.com/agent-network/latest/agent-network-local-deploy-and-test).

- You can now configure OAuth 2.0 client credentials authentication for LLMs in agent networks. For
  more information, see
  [Agent Network YAML Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference).

- You can now reuse existing MCP assets from Exchange that use SSE transport.

- Agent networks now support Agent Script dialect version 1.4.

- You can now configure authentication for agent cards that use dual egress upstreams. For more
  information, see
  [Agent Network YAML Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference).

- This release fixes an issue in which deployments failed when an agent network reused an existing
  asset from Exchange.

## October 14, 2026

- The Platform MCP server now includes tools to apply open policies and to apply and edit native
  policies from agentic tools, such as Claude and Cursor. A new skill guides agents through applying
  an open policy.

- You can now send governance conformance alerts to Slack and Microsoft Teams channels. Add a Slack
  or Microsoft Teams recipient on the **Notifications** page of a governance profile. Email
  notifications continue when you add a recipient.

  For more information, see
  [Send Conformance Alerts to Slack or Microsoft Teams](https://docs.mulesoft.com/api-governance/configure-notifications#send-slack-teams-alerts).

- MuleSoft Agent in Microsoft Teams now shows the same loading, authentication, and error messages
  as in Slack, and suggests follow-up actions after each answer.

- MuleSoft Agent now responds faster in Slack and Microsoft Teams.

- The MuleSoft bot is now added to a Microsoft Teams channel automatically when you select the
  channel, and the bot name now includes the region, such as **MuleSoft (EU)**.
