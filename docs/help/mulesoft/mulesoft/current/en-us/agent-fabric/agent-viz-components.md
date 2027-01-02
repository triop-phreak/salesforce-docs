---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7ac375af10f5ee4ed9412f5e7011b62a7699e1a89287960aab51385ade49682e
title: Agent Visualizer Components
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/agent-viz-components.md
canonical_url: https://docs.mulesoft.com/agent-fabric/agent-viz-components
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dd182d7e8a74390bd6bfe0c9247e701663c72a8082612d9b009e806ddeaa18d5
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
---

# Agent Visualizer Components

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use Agent Visualizer to identify the parts of your agent network and see how they work together.

- Distinguish node types (agents and MCP servers).

- View edges to see declared and runtime interactions.

- Use layers to focus views on specific environments

- Open details cards to inspect metadata and metrics for nodes and access logs and traces

- Review governance indicators such as Omni Gateway protection and applied policies.

## Node Types

Nodes in the agent network provide a visual representation of the agents and MCP servers within your
agent network including:

- Agentforce agents

- Agents

- Brokers

- MCP servers

For more information, see
[View Node Details](https://docs.mulesoft.com/agent-fabric/agent-viz-view-and-navigate-agent-network#viewing-node-details).

> [!NOTE] Agent Visualizer shows a maximum of 500 nodes. If you have more than 500 nodes, you won’t
> see all of them on the canvas. You can use search to locate specific nodes.

## Edges

Edges represent the relationships and communications among your nodes:

- Declared edges appear between node instances when no runtime information is available because
  there’s no registered traffic between them. Dashed lines on the graph indicate declared edges.

- Runtime edges appear between nodes when traffic is registered and a managed Omni Gateway exists.
  Solid lines on the graph indicate runtime edges. Click a runtime edge to open the details card and
  show the relevant metrics.

  Edges are drawn under specific conditions, primarily when the calling agent is protected by a
  managed Omni Gateway at egress. For agent-to-MCP relationships, edges are automatically drawn when
  the calling agent’s egress or the MCP server’s ingress is protected by a managed Omni Gateway. No
  new policies or extra configuration are needed to make edges visible. For more information, see
  [Deploying Agent Network Ingress and Egress Managed Omni Gateways](https://docs.mulesoft.com/gateway/latest/gateway-managed-ingress-egress)

- If an agent has an egress managed Omni Gateway, when it calls another agent, the edge is visible.

- If the requesting agent doesn’t have an egress Omni Gateway, no edge metric is generated and the
  edge isn’t shown.

- Broker agents that route outbound calls through an egress Omni Gateway, allowing requests between
  broker agents, or from a broker agent to an external agent, appear in the agent network
  visualization.

Selecting an edge opens the details card, which displays relationship information and metrics. For
more information, see
[View Edge Details](https://docs.mulesoft.com/agent-fabric/agent-viz-view-and-navigate-agent-network#view-edge-details).

## Data Flow Layers

Agent Visualizer provides a single, consistent architectural view of all assets defined in Exchange.
The base graph doesn’t change when toggling between production and non-production environments.

- Base graph

  - Always visible

  - Shows all assets defined in Exchange (agents and MCP servers) and their design‑time
    relationships from broker definitions

  - Topology and layout don’t change when switching layers

- Production layer

  - Overlays production instances and metrics on existing nodes and edges

  - Hides sandbox traffic lines

- Sandbox layer

  - Overlays sandbox instances (if they exist) and metrics on existing nodes and edges

  - Shows sandbox traffic as solid edges and hides production traffic lines

For more information about switching between production and sandbox environment layers, see
[View Data Flow Layers](https://docs.mulesoft.com/agent-fabric/agent-viz-view-and-navigate-agent-network#view-data-flow-layers).

## Details Cards

The details card is the primary means for gaining detailed, 360-degree information about a selected
node or edge. It includes metadata and links to relevant resources like logs, policies, and more.

![Agent Visualizer details card showing metadata and links to relevant resources](/mulesoft/current/en-us/agent-fabric/_images/agent-visualizer-details-card.png)

For more information, see
[View Node Details](https://docs.mulesoft.com/agent-fabric/agent-viz-view-and-navigate-agent-network#view-node-details).

### Node Metadata

When you select a node, the details card shows metadata for that agentic asset, including:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>Name</p></div></div></td><td><div><div><p>Name of the asset.</p></div></div></td></tr><tr><td><div><div><p>Description</p></div></div></td><td><div><div><p>Description of the asset.</p></div></div></td></tr><tr><td><div><div><p>Provider</p></div></div></td><td><div><div><p>Provider of the asset.</p></div></div></td></tr><tr><td><div><div><p>Platform</p></div></div></td><td><div><div><p>Platform of the asset, for example, Agentforce or MuleSoft.</p></div></div></td></tr><tr><td><div><div><p>LLM</p></div></div></td><td><div><div><p>LLM provider (for example, <code>OpenAI</code>).</p></div></div></td></tr><tr><td><div><div><p>Skills</p></div></div></td><td><div><div><p>Skills that are supported by the agent. Skills are concrete, callable operations within a capability, with defined input and output. For example,<code>lookupOrder</code>, <code>createCase</code>, <code>updateAddress</code>.</p></div></div></td></tr><tr><td><div><div><p>Linked Agents</p></div></div></td><td><div><div><p>Agents that are linked to the broker.</p></div></div></td></tr><tr><td><div><div><p>MCP Servers and Tools</p></div></div></td><td><div><div><p>MCP servers and tools that are connected to the broker.</p></div></div></td></tr><tr><td><div><div><p>Enabled Capabilities</p></div></div></td><td><div><div><p>Capabilities that are supported by the agent. Capabilities are high-level areas of what an agent can do (domains it supports, for example, customer support or knowledge search).</p></div></div></td></tr><tr><td><div><div><p>Instance Name</p></div></div></td><td><div><div><p>Instance name as it appears in API Manager.</p></div></div></td></tr><tr><td><div><div><p>Environment Type</p></div></div></td><td><div><div><p>Environments the instance is deployed to, for example, <code>sandbox</code> or <code>production</code>.</p></div></div></td></tr><tr><td><div><div><p>Based on Asset Version</p></div></div></td><td><div><div><p>Version of the instance.</p></div></div></td></tr><tr><td><div><div><p>Policies</p></div></div></td><td><div><div><p>Policies that are applied to the instance.</p></div></div></td></tr><tr><td><div><div><p>Governance and Security</p></div></div></td><td><div><div><p>Whether the asset is protected by an Omni Gateway.</p></div></div></td></tr><tr><td><div><div><p>Performance and Health</p></div></div></td><td><div><div><p>Performance and health metrics for the instance including:</p></div><div><ul><li><p>Successful Requests</p><div><p>This metric is shown for brokers, agents, and MCP servers. This is the total number of requests received successfully in the last 24 hours.</p></div></li><li><p>Failed Request Rate</p><div><p>This metric is shown for brokers, agents, and MCP servers. This is the percentage of requests that failed in the last 24 hours.</p></div></li><li><p>A2A Calls Sent</p><div><p>This metric is shown for brokers. This is the total number of messages sent to agents using the Agent2Agent (A2A) protocol in the last 24 hours.</p></div></li><li><p>MCP Calls Sent</p><div><p>This metric is shown for MCP servers. This is the total number of messages sent to MCP servers in the last 24 hours.</p></div></li></ul></div></div></td></tr><tr><td><div><div><p>Monitoring</p></div></div></td><td><div><div><p>Links to logs and traces for quick access to troubleshooting tools.</p></div></div></td></tr><tr><td><div><div><p>Tags</p></div></div></td><td><div><div><p>All tags associated with the asset in Exchange.</p></div></div></td></tr></tbody></table>

> [!NOTE] Broker metadata is defined in the agent network YAML. For more information about the agent
> network YAML, see
> [Define Your Agent Network](https://docs.mulesoft.com/agent-network/latest/agent-network-define-specification).

### Instance Information for an Agent

When you select an agent node, the details card shows environment-specific instance details for that
asset, including:

- Latest asset version

  The details card always shows the most recent (latest) asset version (highlighted) first, along
  with its corresponding instances in the selected environment (Production or Sandbox).

- All earlier versions

  All previous (earlier) instance versions are shown under the latest version.

  Each instance entry includes the asset version number, so you can easily distinguish between
  versions.

- Descending order of asset versions

  Instances are ordered from the most recent (latest) to least recent (earliest) asset version,
  making it easy to track version history over time.

### MCP Server Details

The MCP server details card includes active MCP tools and per‑instance activity.

- Active tools reflect the selected Activity Period and only include tools invoked during that
  window.

- Tools are aggregated across all instances of the MCP server, ranked by throughput, with the top 10
  displayed by default. Select **Show More** to view additional tools.

> [!NOTE] Publish MCP assets in Exchange before the tools are visible. Tools also require telemetry
> from a managed Omni Gateway on the relevant path. Runtime usage shows only allowlisted tools that
> have been called.

### Tool Details

When you select a tool, the tool details card opens. It shows:

- The tool name, icon, and MCP asset information at the top.

- A count of active instances (with traffic for this tool).

- A list of instances with per‑instance metrics (total calls and error rate) for the selected tool.

## Policy Visualization

The policy visualization shows nodes that are protected by an Omni Gateway indicated by a shield
icon. Data about applied policies comes from API Manager.

You can see the details of applied policies in the details card for the selected node.

## See Also

- [Agent Fabric Overview](https://docs.mulesoft.com/agent-fabric/)

- [View and Navigate Your Agent Network in Agent Visualizer](https://docs.mulesoft.com/agent-fabric/agent-viz-view-and-navigate-agent-network)

- [Get Started with Agent Networks](https://docs.mulesoft.com/agent-network/latest/agent-network-get-started)

- [Anypoint Monitoring Overview](https://docs.mulesoft.com/monitoring/)

- [API Manager 2.x](https://docs.mulesoft.com/api-manager/latest/)

- [Anypoint Exchange Overview](https://docs.mulesoft.com/exchange/)
