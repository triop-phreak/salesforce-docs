---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3475d8d381ba80d6f2b364eebea71dab63b56bf6c934ed4f1670c1853ff7eb4
title: Create Dashboards and Widgets with the Marketing Cloud Intelligence MCP Server
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mcp_dashboard_widget.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mcp_dashboard_widget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f6048f52931427d67ff08dd2c2979643742cccbb5becda90226aab99cb24583
description: Describe the dashboard or widget you want in an MCP-compatible AI client, such as Claude Code, Codex, or Cursor. The client creates an unpublished page in your Marketing Cloud Intelligence (MCI) collection. After you review the draft, publish that revision. A published page uses your live MCI data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create Dashboards and Widgets with the Marketing Cloud Intelligence MCP Server

Describe the dashboard or widget you want in an MCP-compatible AI client, such as Claude Code, Codex, or Cursor. The client creates an unpublished page in your Marketing Cloud Intelligence (MCI) collection. After you review the draft, publish that revision. A published page uses your live MCI data.

## Prerequisites

- Configure an MCI MCP server. For details, see [Set Up Marketing Cloud Intelligence MCP Server](https://help.salesforce.com/s/articleView?id=mktg.dato_query_data_with_mcp_server.htm&release=264.0.0&type=5).
- Select **Upgrade Account to Data Canvas** in **Account Settings**, under **Visualization**.
- Select **Custom Widgets** in **Account Settings**, under **Premium Modules**.
- You need permission to create and edit collections and dashboard pages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note

When you add a widget to a published page, the widget is also published automatically. If the page is a draft, the widget remains in draft mode.

## Scenario

You’re a marketing analyst who wants a branded view of campaign performance that Marketing Cloud Intelligence doesn’t offer as a native chart. Instead of building a page widget by widget, you ask Claude Code or Cursor, connected to the MCI MCP server, to create it. You describe a page that shows this month’s spend, revenue, and return on ad spend (ROAS) by channel, using your brand colors and an interactive channel filter. The agent creates an unpublished page in your collection. You review the draft in Marketing Cloud Intelligence and ask the agent to make adjustments. When you’re satisfied with the layout, you ask the agent to publish the page. The published page uses your live marketing data, so you can identify channels with low ROAS and decide where to shift budget. You’ve created a custom, interactive page without manually configuring widgets, filters, or visualizations.

![Channel Performance dashboard with spend, revenue, and ROAS by channel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/MCI_MCP_Dashboard_Widget.png)

## With the MCI MCP tools, you can:

- Describe the page: Tell the agent the layout, metrics, timeframe, and visual style. For example: "Create a rolling timeline of spend and revenue by channel for the last 90 days", or "Create a matrix that compares campaigns by spend and return on ad spend (ROAS)."
- Go beyond native charts: Ask for your brand colors, an interactive readout, and a layout that Marketing Cloud Intelligence doesn’t offer as a native chart. The agent creates that page as a custom widget.
- Use the published page: After you publish the revision, the page uses your live Marketing Cloud Intelligence data. You can see which campaigns are trailing, how a budget change affected ROAS, and which ads show signs of creative wear-out.

#### See Also

- [Query Your Marketing Cloud Intelligence Data with the MCP Server](https://help.salesforce.com/s/articleView?id=mktg.dato_query_data_with_mcp_server.htm&release=264.0.0&type=5 "Use the Marketing Cloud Intelligence (MCI) Model Context Protocol (MCP) server to query marketing data, monitor data pipelines, diagnose issues, and create dashboards and pages from a compatible AI client.")