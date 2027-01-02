---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f89f95c21bd8987903830bd96d824e8533fb3a2777c3ed78bad3036f21cb9c63
title: Connect the Enhanced Experience to Claude Desktop
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/claude-desktop-connect.md
canonical_url: https://docs.mulesoft.com/agent-fabric/claude-desktop-connect
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 67e6d6305247e4d42ecd46cf1b1a6ec34b9d649d405c9b49aa5956ac379fa81e
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: claude desktop, mulesoft mcp server, enhanced experience, administrator configuration, mcp integration, ai integration, mulesoft claude
---

# Connect the Enhanced Experience to Claude Desktop

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Some organizations connect Claude Desktop (or similar assistants) to the enhanced MuleSoft
experience so developers can jump from conversational workflows into governed catalogs and policies
without leaving their preferred environment. Your IT team controls whether this integration is
available, which OAuth scopes apply, and which actions the assistant can initiate on your behalf.

## Before You Begin

- A supported Claude Desktop release and any enterprise controls your company applies to assistant
  software.

- Network access from your workstation to both the assistant vendor endpoints and MuleSoft endpoints
  your security team approved.

- An Anypoint Platform account.

- Mule Developer Generative AI User permission to send prompts to agents.

  For more information, see [Agent Fabric Permissions](https://docs.mulesoft.com/agent-fabric/get-started#permissions).

## Administrator Configuration

- Identity and consent

  Map your Anypoint Platform identity to the assistant context and document which business groups
  can use the integration.

- Allowed actions

  Decide whether the workflow is read-only (for example opening catalog links) or triggers guarded
  operations, then enforce that with roles and internal process.

## Use the Integration

Follow the internal instructions your platform team published, for example a starter prompt, a
packaged connector, or a bookmark that opens the enhanced experience with the required query
parameters. In the browser, complete any additional sign-in or verification your organization
requires.

If the connection stops working after a client or policy update, check certificates, proxy settings,
and token expiry with your administrator before opening a support case.

## Work with the Enhanced Experience via MuleSoft MCP Server

Maintain velocity from your own work environment by executing end-to-end lifecycle tasks in the
enhanced experience using MuleSoft Platform MCP Server. Manage assets, run scanners, configure
gateways, handle governance, and more entirely in natural language from Claude Desktop, VS Code,
ChatGPT, Windsurf, and Cursor.

To get started, see
[Getting Started with MuleSoft Platform MCP Server](https://docs.mulesoft.com/mulesoft-mcp-server/getting-started-platform).

## See Also

- [Get Started with Agent Fabric](https://docs.mulesoft.com/agent-fabric/get-started)

- [Integrate the Enhanced Experience with Slack](https://docs.mulesoft.com/agent-fabric/slack-integrate)

- [Agent Fabric Overview](https://docs.mulesoft.com/agent-fabric/)
