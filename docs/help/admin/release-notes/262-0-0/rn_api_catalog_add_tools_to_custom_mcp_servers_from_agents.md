---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f72493304d3ecf3b5f164924b0da4f8bfac94d3ae736ddf99c238b462ee0125b
title: Map Your Agents to MCP Server Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_api_catalog_add_tools_to_custom_mcp_servers_from_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_add_tools_to_custom_mcp_servers_from_agents.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 824c5448d129f0c1be4c6ca770c03bd0c72017311d478b01b9af3a90eacff0b4
description: Use API Catalog to map your agents to tools in your custom Salesforce MCP servers. These tools make your Agentforce agents available through Salesforce-hosted MCP servers to external clients like Claude or ChatGPT.
products:
  - Cross Cloud
release: "262"
---
# Map Your Agents to MCP Server Tools

Use API Catalog to map your agents to tools in your custom Salesforce MCP servers. These tools make your Agentforce agents available through Salesforce-hosted MCP servers to external clients like Claude or ChatGPT.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, Performance, and Unlimited Editions.

**When:** This feature is generally available in June 2026.

**How:** When you create or update a custom MCP server, select MCP server tools from your available agents. In Setup, in API Catalog MCP Servers, select **Salesforce Servers**. Select a custom MCP server, and make sure that you deactivate it if it’s active. Click **Add Server Assets**, and then select **Add Tools**. Select **Agentforce agents**, and then select an agent. You can add the same agent multiple times as a tool. This duplicates the tool information and gives a unique name to each occurrence. After you save, edit the tools to tailor them to your needs.

#### See Also

- [_Salesforce Help_: Create Custom Salesforce MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_create_custom_salesforce_mcp_servers.htm&language=en_US)