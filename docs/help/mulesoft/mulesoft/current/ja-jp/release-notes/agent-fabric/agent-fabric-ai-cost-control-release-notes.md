---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fa03741aea4c51ba759fb009b47b06a1c9aebacce7694614a2079c220a524cf3
title: "Agent Fabric: AI Cost Control Features Release Notes"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/agent-fabric/agent-fabric-ai-cost-control-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/agent-fabric/agent-fabric-ai-cost-control-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9825e3a2ecd4eebb1d73f97bee7d8ad2aa5d35ce6f17f2d91e8912986777a076
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Agent Fabric: AI Cost Control Features Release Notes

These release notes describe new and changed Agent Fabric features for budget management, including the FinOps dashboard and model wallets, and for cost optimization, including model-based routing, semantic routing, semantic caching, and cost optimization policies for MCP servers and agents.

To see fixed issues and the full release history, see [Agent Fabric Release Notes](https://docs.mulesoft.com/jp/release-notes/agent-fabric/agent-fabric-release-notes).

## [](#december-4-2026)December 4, 2026

- The **Optimizations** tab now compares the selected timeframe with the previous period of the same length in the summary metrics at the top of the page and in the **Spend** column.
    
    For more information, see [Optimizations Tab](https://docs.mulesoft.com/agent-fabric/costs-manage#optimizations-tab).
- The **Model Proxies**, **Agents**, and **MCP Servers** tabs on the **Optimizations** tab now show the number of instances in each tab, for example **Agents (2)**.
- The **Agents** view of the **Optimizations** tab now shows an alert with a link to cost configuration when costs aren’t configured in dollars, so you know why some agents show no spend.

## [](#november-9-2026)November 9, 2026

- The **Optimizations** tab for MCP servers now shows an alert with a link to cost configuration when costs aren’t configured in dollars, so you know why some values appear in tokens.
- The timeframe selector on the **Optimizations** tab now includes a 6-hour option.

## [](#october-14-2026)October 14, 2026

- Azure OpenAI no longer appears as a provider option when you create a semantic service, because it isn’t supported.