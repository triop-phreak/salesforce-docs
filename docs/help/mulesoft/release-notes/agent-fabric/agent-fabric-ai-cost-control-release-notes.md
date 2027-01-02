---
product: Release Notes
version: master
---

# Agent Fabric: AI Cost Control Features Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe new and changed Agent Fabric features for budget management, including
the FinOps dashboard and model wallets, and for cost optimization, including model-based routing,
semantic routing, semantic caching, and cost optimization policies for MCP servers and agents.

To see fixed issues and the full release history, see
[Agent Fabric Release Notes](agent-fabric-release-notes).

## December 4, 2026

- The **Optimizations** tab now compares the selected timeframe with the previous period of the same
  length in the summary metrics at the top of the page and in the **Spend** column.

  For more information, see [Optimizations Tab](../../agent-fabric/costs-manage#optimizations-tab).

- The **Model Proxies**, **Agents**, and **MCP Servers** tabs on the **Optimizations** tab now show
  the number of instances in each tab, for example **Agents (2)**.

- The **Agents** view of the **Optimizations** tab now shows an alert with a link to cost
  configuration when costs aren’t configured in dollars, so you know why some agents show no spend.

## November 9, 2026

- The **Optimizations** tab for MCP servers now shows an alert with a link to cost configuration
  when costs aren’t configured in dollars, so you know why some values appear in tokens.

- The timeframe selector on the **Optimizations** tab now includes a 6-hour option.

## October 14, 2026

- Azure OpenAI no longer appears as a provider option when you create a semantic service, because it
  isn’t supported.
