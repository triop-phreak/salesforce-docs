---
product: Agent Fabric
keywords: agent fabric, mulesoft, getting started, ai agents, learning map
---

# Learn About Agent Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

AI agents, MCP servers, and APIs are built across multiple platforms. That makes reuse, consistent
security, and end-to-end LLM spend tracking difficult. Agent Fabric is the control plane for that
landscape.

- Find every agent, MCP server, and API in the registry so you reuse what exists instead of
  rebuilding it.

- Make the APIs, applications, and agents you already run available as tools, so agents can take
  action without a rebuild.

- Put the same authentication, access, and security rules on live traffic, regardless of which
  platform built the agent.

- See where token spend goes, cap it, and stop paying a frontier model for work a smaller model can
  do.

The end-to-end journey for Agent Fabric consists of these tasks, each with links to relevant content
to assist you in completing them.

<table><colgroup><col> <col> <col></colgroup><tbody><tr><td><div><div><div><img src="../reuse/_images/lm_start.png" alt=""></div></div><div><p><span>Learn About Agent Fabric</span></p></div><div><p>Start with how the registry, agent actions, governance, and cost control fit together. Then pick a job.</p></div><div><ul><li><p><a href="./">Agent Fabric Overview</a></p></li><li><p><a href="glossary">Agent Fabric Glossary</a></p></li><li><p><a href="ai-assistant-use">Use the MuleSoft Agent</a></p></li><li><p><a href="https://salesforce.vidyard.com/watch/8B2uU8xgSRp5DGqB7NcRsU">Video: Get Started with Enhanced MuleSoft Experience</a></p></li><li><p><a href="https://trailhead.salesforce.com/content/learn/modules/enhanced-mulesoft-experience-quick-look">Enhanced MuleSoft Experience Quick Look</a></p></li><li><p><a href="https://www.youtube.com/watch?v=GAqwPie16ic">Video: What is Agent Fabric?</a></p></li><li><p><a href="https://www.youtube.com/watch?v=zJ6lcyK9q_s&amp;list=PLiONnRuKRuJAzT0HdrTkYvd6GmRnAHvsO&amp;index=9">Video: Eliminate Agent Sprawl With Agent Fabric</a></p></li><li><p><a href="https://www.mulesoft.com/lp/demo/agent-fabric-interactive-demo">Interactive Demo: Agent Fabric</a></p></li></ul></div></div></td><td><div><div><div><img src="../reuse/_images/lm_explore_1.png" alt=""></div></div><div><p><span>Register Agentic Services</span></p></div><div><p>Catalog agents, MCP servers, and APIs from any provider or registry, add model proxies and gateways, and create MCP servers. Discover services and import data assets with scanners.</p></div><div><ul><li><p><a href="registry-overview">View Your Portfolio</a></p></li><li><p><a href="services-add-to-portfolio">Add Services to Your Portfolio</a></p><div><ul><li><p><a href="services-connect-providers-to-add">Connect to Service Providers</a></p></li><li><p><a href="scanners-add-from-providers">Enable Automated Service Discovery</a></p></li><li><p><a href="data-assets-view">View Data Assets in the Data Catalog</a></p></li><li><p><a href="services-register-manually">Register Services Manually</a></p></li><li><p><a href="https://salesforce.vidyard.com/watch/SUqMBGoqtj3yrXE68cET34">Video: Register Services in Your Portfolio</a></p></li><li><p><a href="instances-add">Create &amp; Manage Instances of Services</a></p></li><li><p><a href="https://salesforce.vidyard.com/watch/yNgFyJtT4MV6fYSvwbaZQ2">Video: Create and Manage Instances</a></p></li><li><p><a href="scanners-manage">Scan for Updates from Service Providers</a></p></li><li><p><a href="providers-manage">Manage Service Provider Connections</a></p></li><li><p><a href="https://salesforce.vidyard.com/watch/SUqMBGoqtj3yrXE68cET34">Video: Discover Services with Providers and Scanners</a></p></li></ul></div></li><li><p><a href="https://blogs.mulesoft.com/news/agent-scanners/">Blog: Catalog Agents Automatically With Scanners</a></p></li><li><p><a href="https://videos.mulesoft.com/watch/fqPcAHf5h7RYdfdSqhY9ju">Video: New Scanners for Agent Management</a></p></li></ul></div></div></td><td><div><div><div><img src="../reuse/_images/lm_develop_1.png" alt=""></div></div><div><p><span>Enable Agent Actions</span></p></div><div><p>Make your existing APIs, applications, and agents available as tools. Start by exposing existing APIs as MCP servers, and use an A2A bridge for agents that aren’t A2A-compliant. Add a broker only when work spans specialized agents.</p></div><div><ul><li><p><a href="services-create-mcp-server">Expose APIs as MCP Servers</a></p></li><li><p><a href="../mcp-connector/latest/">Build a Custom MCP Server with MCP Connector</a></p></li><li><p><a href="services-create-a2a-bridge">Make an Agent A2A Compliant with A2A Bridge</a></p></li><li><p><a href="../a2a-connector/latest/">Add A2A Support to a Mule App with A2A Connector</a></p></li><li><p><a href="../agent-network-home/">Coordinate Services with Agent Networks</a></p><div><ul><li><p><a href="../agent-network/latest/agent-network-overview">Build Agent Networks</a></p></li><li><p><a href="../agent-network/latest/agent-network-publish">Publish Agent Network Projects to Exchange</a></p></li></ul></div></li><li><p><a href="https://videos.mulesoft.com/watch/Dn9QXJKDzTxSJPNgra9LoM">Video: Expose APIs and MCPs Using MCP Bridge</a></p></li></ul></div></div></td></tr></tbody></table>

<table><colgroup><col> <col> <col></colgroup><tbody><tr><td><div><div><div><img src="../reuse/_images/lm_build_1.png" alt=""></div></div><div><p><span>Apply Governance to Your Services</span></p></div><div><p>Put Omni Gateway in the request path so authentication, monitoring, and policy enforcement run on live traffic. Define rules once, then apply them across agents, APIs, and MCP servers.</p></div><div><ul><li><p><a href="governance-work-with-strategies">Enforce Compliance with Governance Strategies</a></p><div><ul><li><p><a href="policies-open">Apply a Single Policy Across Providers</a></p></li><li><p><a href="governance-govern-third-party-apis">Govern Third-Party Provider APIs</a></p></li><li><p><a href="governance-monitor-cross-gateway-conformance">Monitor Cross-Gateway Conformance</a></p></li></ul></div></li><li><p><a href="policies-overview">Manage Policies on Gateway Providers</a></p></li><li><p><a href="../gateway/latest/gateway-managed-ingress-egress">Deploy Agent Network Managed Omni Gateways</a></p></li><li><p><a href="https://videos.mulesoft.com/watch/2E2PkqzMnLEjoDhL5YkywT">Video: AI Gateway LLMs Overview</a></p></li><li><p><a href="https://videos.mulesoft.com/watch/uQtoaAv9AUGmZQteNTTZF1">Video: Govern Salesforce Headless 360 with Agent Fabric</a></p></li></ul></div></div></td><td><div><div><div><img src="../reuse/_images/lm_develop_1.png" alt=""></div></div><div><p><span>Secure Your Services</span></p></div><div><p>Secure the services you already run so leaked keys, open vulnerabilities, and compromised agents are harder to start and faster to stop.</p></div><div><ul><li><p><a href="services-secure">Secure Services in Your Portfolio</a></p></li><li><p><a href="rogue-agents-detect-and-contain">Detect &amp; Contain Rogue Agents</a></p></li><li><p><a href="vaults-manage">Use Credentials from External Vaults</a></p></li><li><p><a href="akamai-risk-correlation">Correlate Risk Using Akamai</a></p></li></ul></div></div></td><td><div><div><div><img src="../reuse/_images/lm_optimize_1.png" alt=""></div></div><div><p><span>Monitor Usage and Control Costs</span></p></div><div><p>Give agents one governed endpoint for multiple LLM providers. Then cap token spend and reduce what each call consumes.</p></div><div><ul><li><p><a href="costs-manage">Manage Costs and Token Usage</a></p></li><li><p><a href="model-proxy">Create and Manage Model Proxies</a></p></li><li><p><a href="model-proxy-token-reports">View Token Usage and Model Proxy Metrics</a></p></li><li><p><a href="models-costs-manage">Set Model Costs for Spend Tracking</a></p></li><li><p><a href="model-wallets-manage">Cap Spend for Callers of Model Proxies</a></p></li><li><p><a href="model-proxy-semantic-caching-service">Configure Semantic Caching Services</a></p></li></ul></div></div></td></tr><tr><td><div><div><div><img src="../reuse/_images/lm_data_end_1.png" alt=""></div></div><div><p><span>Monitor Services and Agent Traffic</span></p></div><div><p>See how agents, brokers, and MCP servers connect. Watch latency, errors, and volume in production.</p></div><div><ul><li><p><a href="agent-viz-overview">Visualize Your Agent Network</a></p></li><li><p><a href="services-monitor">Monitor Services in Your Portfolio</a></p></li><li><p><a href="services-view-detailed-metrics">View Detailed Metrics</a></p></li><li><p><a href="alerts-configure-notifications">Configure Notifications</a></p></li><li><p><a href="https://salesforce.vidyard.com/watch/T3gwcM44w5qpN5ze6WUwoK">Video: Monitor Services Health</a></p></li><li><p><a href="../monitoring/anypoint-insights-agentic">View Agent Metrics in Anypoint Monitoring</a></p></li><li><p><a href="../monitoring/logs-search-hf#search-agentic">Get Logs for Agentic Assets</a></p></li><li><p><a href="../monitoring/traces">View Traces in Anypoint Monitoring</a></p></li><li><p><a href="external-systems-connect">Connect to External Systems</a></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## See Also

- [Agent Fabric Overview](./)

- [Anypoint Code Builder Overview](../anypoint-code-builder/)

- [Agent Fabric Permissions](get-started#permissions)

- [Connecting a Trusted Salesforce Organization to Anypoint Platform](../access-management/connecting-salesforce-orgs)

- [Enabling or Disabling Generative AI for Anypoint Platform](../access-management/enabling-generative-ai)

- [Anypoint Code Builder](../anypoint-code-builder/)

- [Anypoint Exchange](../exchange/)

- [Anypoint Monitoring](../monitoring/)

- [Agent Visualizer](agent-viz-overview)
