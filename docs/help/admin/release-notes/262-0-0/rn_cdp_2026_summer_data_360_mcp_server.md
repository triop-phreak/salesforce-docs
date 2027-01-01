---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c72a1e15d35ef5163a86a65a36bc155f2cfbbcd3295814ef18bd5d9b5cccc467
title: Connect Agents Using Data 360 MCP Server
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_data_360_mcp_server.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_data_360_mcp_server.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f210350a18c8c77c591abdf399e9fb9086f2855e8afeed211aa48e2a517f994d
description: The Data 360 Model Context Protocol (MCP) Server connects Claude Code, Cursor, ChatGPT, or any MCP-compatible AI client to real-time, unified customer data from Data 360. Use the MCP Server to enable agents that work directly with Data 360.
products:
  - Cross Cloud
release: "262"
---
# Connect Agents Using Data 360 MCP Server

The Data 360 Model Context Protocol (MCP) Server connects Claude Code, Cursor, ChatGPT, or any MCP-compatible AI client to real-time, unified customer data from Data 360. Use the MCP Server to enable agents that work directly with Data 360.

- **Setup**: set up data mappings, identity resolution, and developer environments by using agents.
- **Personalize**: manage unified profiles and calculated insights via the API at run time, so agents keep pace with customer behavior.
- **Activate**: ingest, transform, and activate data through agentic prompting.
- **Orchestrate**: query unified customer profiles, trigger segmentation, and manage identity resolution directly via an agent.

**Where:** The Data 360 MCP Server is available for Data 360 in the Developer, Enterprise, Performance, and Unlimited editions.

**When:** This change is available starting in July 2026.

**Who:** Any Data 360 user with access to an external client app that has `refresh_token`, `mcp_api`, and `cdp_api` scopes. The MCP server uses your Salesforce permissions for any actions that agents take on your behalf.

**Why:** AI agents depend on current, accurate context to produce useful results. Without a direct connection to enterprise data, agents rely on stale snapshots. Using the Data 360 MCP Server, AI agents can act on trusted enterprise data immediately, without custom data pipelines or custom security.

**How:** To get started with the Data 360 MCP Server, see [Connecting an MCP Client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html) and [Data 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/data360-mcp.html).