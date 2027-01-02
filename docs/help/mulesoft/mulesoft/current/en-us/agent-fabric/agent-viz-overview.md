---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 706e359583c40de382a3263a882ff21ed33d7348948be46c09d4181c6ea357bb
title: Visualize Agent Networks
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/agent-viz-overview.md
canonical_url: https://docs.mulesoft.com/agent-fabric/agent-viz-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8910358cca4af13376f8a82d5c5ba3213f63fdd91c5a2921348c6fa05038c65e
description: Agent Visualizer maps your enterprise agent network in real time, showing connections between agents, MCP servers, LLMs, and external platforms including Amazon Bedrock, Microsoft Copilot, and Google Vertex AI.
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
description: Agent Visualizer maps your enterprise agent network in real time, showing connections between agents, MCP servers, LLMs, and external platforms including Amazon Bedrock, Microsoft Copilot, and Google Vertex AI.
---

# Visualize Agent Networks

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Agent Visualizer provides a detailed visual graph of your agent network so you can see, understand,
and interact with your enterprise’s evolving network of agents, Model Context Protocol (MCP)
servers, and large language models (LLMs). Agent Visualizer gives you insight into hidden agent
interactions, governance gaps, and performance bottlenecks.

Agent Visualizer supports agents created in external platforms including Amazon Bedrock, Microsoft
Copilot, and Google Vertex AI.

With Agent Visualizer, you can:

- View all connected agents, MCP servers, and LLMs on a single map, including relationships and
  direction of calls.

- View real-time call volume between agents and MCP servers to identify key pathways and under- or
  overused connections.

- Identify which agents lack Omni Gateway policy coverage to spot governance gaps.

- Select any node to view its purpose, origin, and all active running instances.

- Filter traffic by production and nonproduction environments.

![Agent Visualizer graph showing a network of agents](/mulesoft/current/en-us/agent-fabric/_images/agent-visualizer.png)

## Agent Visualizer Use Cases

Use Agent Visualizer to gain clarity and control over your agent ecosystem.

- Discover your agent landscape.

  Architects and platform teams can view a complete network graph of enterprise agents to map
  dependencies, plan integrations, and eliminate shadow IT.

- Monitor real-time usage.

  Developers can validate adoption and consumption patterns by overlaying real-time transaction
  traffic, helping them optimize performance and capacity.

- Assess security and compliance coverage.

  Security teams can visualize active policies across the network to verify enforcement, spot
  vulnerabilities, and make sure regulatory compliance.

- Troubleshoot failures faster.

  Operators can trace dependencies, isolate failing nodes, and deep-link into service logs for rapid
  incident response and root cause analysis.

## Before You Begin

Before getting started, make sure you have:

- An Anypoint Platform account

- Required [Agent Visualizer permissions](#av-permissions)

## Agent Visualizer Permissions

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>To…​</th><th>Required Permission</th><th>Notes</th></tr></thead><tbody><tr><td><div><div><p>View monitoring data for agentic assets.</p></div></div></td><td><div><div><p>Anypoint Monitoring: Monitoring Viewer</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>View agentic assets.</p></div></div></td><td><div><div><p>Exchange: Exchange Viewer</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>View API nodes and relationships.</p></div></div></td><td><div><div><p>API Manager: View APIs Configuration</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>View policies for assets.</p></div></div></td><td><div><div><p>API Manager: View Policies</p></div></div></td><td><div></div></td></tr></tbody></table>

## See Also

- [Anypoint Monitoring](https://docs.mulesoft.com/monitoring/)

- [Anypoint Exchange](https://docs.mulesoft.com/exchange/)

- [Anypoint API Manager](https://docs.mulesoft.com/api-manager/latest/)

- [Agent Fabric](https://docs.mulesoft.com/agent-fabric/learning-map-agent-fabric)

- [MCP Server](https://docs.mulesoft.com/mulesoft-mcp-server/)

- [Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/)

- [Agentforce](https://www.salesforce.com/agentforce/)
