---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f98fd1c6b42cdff537660729aeda56548da14e79781edb4b6fc4325b7f0f1003
title: Tableau Next MCP Beta Server (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_mcp_beta_server.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_mcp_beta_server.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2bd7da3f35c09f62e5cb4eae5f483c707fa953450732ee0841b4a94ed3c058b
description: The Tableau Next Model Context Protocol (MCP) Beta Server is a companion to the generally available Tableau Next MCP Server. It gives you early access to tools that create, update, and delete dashboards, semantic models, visualizations, and alerts before they reach general availability.
products:
  - Tableau Next
release: "264"
---
# Tableau Next MCP Beta Server (Beta)

The Tableau Next Model Context Protocol (MCP) Beta Server is a companion to the generally available Tableau Next MCP Server. It gives you early access to tools that create, update, and delete dashboards, semantic models, visualizations, and alerts before they reach general availability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Tableau Next MCP Beta Server is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/customer-agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## How the Beta Server Differs from the Generally Available Server

The generally available Tableau Next MCP Server connects your AI agent to Tableau Next for querying and discovery. It lets your agent (whether Claude, ChatGPT, Slackbot, or any MCP-compatible client) ask questions in natural language, retrieve metadata, and explore your analytical assets, but it can't create or modify Tableau Next assets.

The beta server adds tools that create, update, and delete Tableau Next assets, including dashboards, semantic models, visualizations, and alerts. You can use both servers at the same time in the same org.

## When to Use Each MCP Server

Use the generally available (GA) MCP server when you need production-ready access to Tableau Next across your org. It lets your agents ask questions, retrieve metadata, browse assets, and run analytics.

Use the beta MCP server to experiment with building and editing Tableau Next assets: create dashboards, update semantic models, set up alerts, or optimize your semantic model for AI consumption. These tools are new and still under active development, so use them with discretion.

A common practice is to run the beta server on a sandbox or personal org while using the GA server for broad distribution across your company.

Some situations where the beta server adds value:

- You want to build a dashboard or visualization from scratch, without opening the Tableau Next editor.
- You're managing semantic models at scale and want to create, update, or delete data objects, metrics, and relationships directly from your AI agent.
- You want to monitor a key metric and have alerts sent automatically when it changes, in your flow of work.
- You're setting up a new workspace and want to create data objects from a file upload or a Snowflake connection.
- You want to optimize how your AI agent understands your data by auto-generating metadata descriptions or running accuracy tests.

## Setup and Licensing

Setup and licensing for the beta server are similar to the generally available server. Follow the steps in [enable Tableau Next MCP (MCP) Server](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_mcp_enable.htm&language=en_US), and select **Tableau Next Beta** from the servers list.

#### See Also

- [_Salesforce Help:_ Tableau Next MCP Beta Server Tool Reference](https://help.salesforce.com/s/articleView?id=analytics.tua_data_tableau_next_mcp_beta_server_tool_reference.htm&release=264.0.0&type=5 "This reference contains beta tools for Tableau Next Model Context Protocol (MCP) Server. Each tool is organized by its category in alphabetical order")
- [_Salesforce Help:_ Tableau Next MCP Server Troubleshooting and Tips for Success](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_mcp_tips.htm&language=en_US)