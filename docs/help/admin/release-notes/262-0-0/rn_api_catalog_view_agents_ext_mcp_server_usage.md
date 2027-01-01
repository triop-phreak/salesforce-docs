---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c0a672cd860e0ddfcd6c66a57d8ad25157977428992d8b3402f9b7618337bca
title: View Agents That Use an External MCP Server
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_api_catalog_view_agents_ext_mcp_server_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_view_agents_ext_mcp_server_usage.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af39a5053c187a1c7883846640bb85770f76194c047baf2efc8107ba3236e86d
description: Before you change or delete an external MCP server, check which Agentforce agents use its tools. If agents use the server, you can't delete it until you remove the server from those agents.
products:
  - Cross Cloud
release: "262"
---
# View Agents That Use an External MCP Server

Before you change or delete an external MCP server, check which Agentforce agents use its tools. If agents use the server, you can't delete it until you remove the server from those agents.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** Agent usage details for external MCP servers are generally available in August 2026.

**How:** In Setup, go to API Catalog MCP Servers and select **External Servers**. Select an external MCP server, and then select the **Usage** tab. The **Agents** table lists every agent that uses at least one tool from that server. To delete a server that's in use, remove it from each listed agent first, and then retry the deletion.

#### See Also

- [_Salesforce Help_: Register External MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_manage_manual_external_mcp_servers.htm&language=en_US)