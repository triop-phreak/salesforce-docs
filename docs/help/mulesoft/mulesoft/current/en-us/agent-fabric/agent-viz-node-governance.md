---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cc079ff0ad13201c42884e20b32a8e0c2b7e292454ddfda7d87f25c0e8a4829a
title: Govern Nodes in Agent Visualizer
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/agent-viz-node-governance.md
canonical_url: https://docs.mulesoft.com/agent-fabric/agent-viz-node-governance
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f31e641682a95e5e03fe6ad46f6f9ddb3b35b903a73a3db3631d7b44dfe299da
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
---

# Govern Nodes in Agent Visualizer

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

See which nodes in your agent network are protected and which policies are applied. Open the asset
in API Manager to review more details about its policies. If a node isn’t protected, you can add a
managed Omni Gateway and create the appropriate instance to enforce policies.

## View Node Policies

1.  Look for the shield icon on nodes to see which nodes are secured by Omni Gateways.

2.  Click the node to open the details card and see the policies that are applied to the node.

3.  Click **View Policies** to view the policies for this instance in API Manager.

    Policies are listed by category on the left and applied policies are listed on the right.

## Add an Omni Gateway

Add a managed Omni Gateway to the node to enforce authentication, rate limits, and other policies at
ingress and egress, and to emit telemetry for monitoring and visualization.

1.  Click the node to open the details card.

2.  Click **Add Omni Gateway**.

3.  In API Manager, add an instance of the asset (MCP server or agent) to protect.

    For information about adding an MCP server or agent instance, see
    [Add an Omni Gateway Agent or Tool Instance](https://docs.mulesoft.com/api-manager/latest/create-instance-task-agent-tool).

## See Also

- [Agent Fabric Overview](https://docs.mulesoft.com/agent-fabric/)

- [View and Navigate Your Agent Network in Agent Visualizer](https://docs.mulesoft.com/agent-fabric/agent-viz-view-and-navigate-agent-network)

- [Omni Gateway Overview](https://docs.mulesoft.com/gateway/latest/)
