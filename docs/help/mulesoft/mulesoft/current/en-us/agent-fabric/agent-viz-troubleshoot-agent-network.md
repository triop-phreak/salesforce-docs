---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 93e9ad8a7503a88702ea06b21a261b78f3d96659fcc39e5169c877f8120458b1
title: Troubleshoot Your Agent Network in Agent Visualizer
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/agent-viz-troubleshoot-agent-network.md
canonical_url: https://docs.mulesoft.com/agent-fabric/agent-viz-troubleshoot-agent-network
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8e85782232ca2b8efc83a42ab96ed1e055cd2fb5613a956e48507b2bf87ab0b6
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
---

# Troubleshoot Your Agent Network in Agent Visualizer

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use Agent Visualizer with Anypoint Monitoring to diagnose issues across agents and MCP servers. Open
a node’s details card to see associated metrics and access logs and traces in Anypoint Monitoring.

## View Metrics

The details card for a node includes a **Performance and Health** section with metrics. You can also
view additional metrics in Anypoint Monitoring.

1.  Select a node to open the details card.

2.  In **Performance and Health**, click **View Metrics** to view additional metrics in Anypoint
    Monitoring.

For more information, see [Monitoring Agentic Assets](https://docs.mulesoft.com/monitoring/anypoint-insights-agentic).

## Access Logs

You can access and view logs for an asset instance in Anypoint Monitoring or API Manager, depending
on your organization’s Anypoint Platform subscription.

1.  Click the node to open the details card.

2.  Click **View Logs** to access the logs for the node.

    Instance-specific logs for the agent or MCP server are shown.

    If your organization has the Anypoint Integration Advanced package or a Titanium subscription to
    Anypoint Platform, you can view the logs for the asset instance in Anypoint Monitoring. For more
    information, see [Get Logs for Agentic Assets](https://docs.mulesoft.com/monitoring/logs-search-hf#search-agentic).

    If your organization doesn’t have the Anypoint Integration Advanced package or a Titanium
    subscription to Anypoint Platform, you can view the logs for the asset instance in API Manager.
    For more information, see
    [Viewing Managed Omni Gateway Runtime and Access Logs in Anypoint Monitoring](https://docs.mulesoft.com/gateway/latest/managed-view-logs-in-monitoring).

## Access Traces

> [!NOTE] This beta feature is available only if your organization has the Anypoint Integration
> Advanced package or a Titanium subscription to Anypoint Platform.

For more information, see [Examining Traces](https://docs.mulesoft.com/monitoring/traces).

1.  Click the node to open the details card.

2.  Click **View Traces** to access the traces for the node.

    Anypoint Monitoring opens and you can view the **Traces Details** page for the asset instance.

## See Also

- [Using Logs in Anypoint Monitoring](https://docs.mulesoft.com/monitoring/logs)

- [Examining Traces](https://docs.mulesoft.com/monitoring/traces)

- [Known Issues](https://help.salesforce.com/s/issues)
