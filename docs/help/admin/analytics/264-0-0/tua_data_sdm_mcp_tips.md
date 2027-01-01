---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8a1940e7b344b47e815fb5b95fec965c78fa264a91170d7b82a18ab297e14ea
title: Tableau Next MCP (Model Context Protocol) Server Troubleshooting and Tips for Success
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_mcp_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_mcp_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6778a19372af21073fdb6a35feef30581339086af722f4e96385c269629cb4ab
description: Use these solutions to resolve common issues and optimize the performance of Tableau Next MCP Server across different AI clients.
products:
  - Tableau Next
release: "264"
---
# Tableau Next MCP (Model Context Protocol) Server Troubleshooting and Tips for Success

Use these solutions to resolve common issues and optimize the performance of Tableau Next MCP Server across different AI clients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

## General Connectivity Issues

- **Server Connection Fails:** Run the initial command that connects AI clients (like ChatGPT or Claude) to Tableau Next MCP Server and confirm it connects successfully.
- **Claude Disconnections:** Updates to your configuration, or inactivity with Claude for a few hours, can cause the session managed by Tableau Next MCP Server to disconnect. To resolve this, exit and re-open Claude. If the issue persists, click "Search and tools," select "Manage connectors," and reconnect the Tableau Next MCP custom connector.

## Optimization for AI Clients (ChatGPT, Claude, Cursor)

- **Performance Expectations:** Note that AI clients like Claude desktop can vary in their response time depending on the specific AI client, the model being used, and their connection to the MCP server via HTTPS. For example, Claude Desktop might take about a minute to produce an answer, while native Agentforce is considerably faster, often 10-20 times quicker.
- **Context Retrieval:** If the agent needs to find named business metrics or KPIs rather than raw fields, prompt it to use the list\_semantic\_model\_metrics tool.
- **Stop Claude Tool Prompts:** If Claude keeps asking for your approval before running tools, navigate to the "Manage Connectors" setup page, edit the tab-next-mcp connector, and change the tool permissions to "Always allow". Ensure you don't turn off notifications for tools that require manual approval.****Data and Tool Access****

## Data and Tool Access

- **Missing Q&A Tools:** If you can't access the Analytics Q&A capabilities, verify that Concierge is enabled in your Salesforce Org. Users are only able to see and work with the tools they have permissions to use.
- **Permissions and Governance:** MCP sessions use OAuth-authenticated users, meaning any permissions or restrictions that apply to your user profile also apply to your MCP session. The MCP enforces your standard Tableau user permissions, semantic model definitions, and Trust Layer protections.
- **"Unavailable for you at the moment" Error:** If you receive a message stating an item is unavailable, this specifically indicates a lack of permissions for that asset. If this happens, review the MCP documentation for further details.

#### See Also

- [_Salesforce Help:_ Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics.htm&language=en_US)
- [Configure the Service Agent Analytics Semantic Model and Metrics](https://help.salesforce.com/s/articleView?id=analytics.tua_create_service_agent_analytics_sdm.htm&release=264.0.0&type=5 "The Tableau Next Service Agent Model and Metrics template is designed to enhance service agent performance and conversation metric tracking. It helps you optimize agents by providing a tailored set of data. The template installs the semantic model, 14 pre-configured metrics, and over 30 calculated fields. These insights offer a detailed analysis of agent sessions across various dimensions, enabling data-driven decisions, improving agent quality, and identifying specific areas for agent improvement.")