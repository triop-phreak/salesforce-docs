---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c5282c0cb9139e089497c4f4fd67e05aa0890db9cb993c0e77a975258365c2c7
title: Build Agent Networks for Agent Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-network/latest/agent-network-overview.md
canonical_url: https://docs.mulesoft.com/agent-network/latest/agent-network-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2292675a0f14a60ddd8ecdcc2c5dc050b77388fb048209bb7aa786e9c2eee16c
description: MuleSoft Documentation Site
products:
  - Build Agent Networks
release: "2.0"
latest: true
---
---
product: Build Agent Networks
version: 2.0
is-latest-version: true
---

# Build Agent Networks for Agent Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

An agent network is a coordinated group of agents, brokers, LLMs, and MCP servers that acts as a
central hub for defining, validating, and executing agentic processes across your enterprise.

An agent network provides the building blocks of your agentic deployment while MuleSoft Agent Fabric
helps you maximize the potential of every AI agent with centralized discovery, orchestration across
agents and tools, cross-ecosystem governance, and full transparency into agentic interactions.

You define your agent network in a simple, human-readable YAML file in Anypoint Code Builder. This
approach abstracts away the underlying technical complexities, allowing you to focus on the business
constraints and context of your process without needing to understand the inner workings of the
orchestration engine.

At the start of a new agent network project, MuleSoft provides a YAML template and Agent Script file
to give you a head start. You can use MuleSoft Vibes to configure your network, publish the assets
to Anypoint Exchange, and deploy your agent network instance.

## Key Benefits of Agent Networks

Create robust, automated agent networks with these key benefits.

- Simplified Development

  Define your agent processes in an intentional way using a simple YAML file, which is easier and
  faster than writing complex code.

- Safety and Governance

  Ensure control and compliance across every agent and tool interaction with enterprise-grade
  governance.

- Observability

  Gain insight into agent actions with a visual trace of their decision-making.

- Flexibility

  Coordinate any type of agent and tool, regardless of where it’s built and deployed so you can
  build a diverse network of agents.

- Tool and Agent Invocation

  Manage the invocation of both deterministic (tool-based) and probabilistic (LLM-based) actions.

## The Guided Determinism Pattern

Brokers in agent network 2.0 architecture use a guided deterministic approach by separating steps
requiring probabilistic LLM reasoning from those requiring deterministic control-flow logic.

- Probabilistic (LLM-based) nodes handle complex, open-ended decisions that require nuanced
  judgment, such as classification or AI-powered thinking.

- Deterministic nodes manage all remaining predefined execution paths, ensuring a fixed and
  guaranteed workflow after a key probabilistic judgment has been finalized.

This structure allows brokers to apply high-level LLM intelligence where complex judgment is needed,
while the overall agent graph maintains reliable, rule-based predictability across the operational
flow.

## Agent Network Components

Agent networks use LLMs for reasoning and planning and integrate with Anypoint Connector for MCP
(Model Context Protocol) and Anypoint Connector for Agent2Agent (A2A) communication.

You define a broker and its nodes in Agent Script. Nodes connect in a graph so each path runs in a
specific order and can combine deterministic steps with LLM reasoning. After you publish the agent
network, brokers appear as specialized agents in Anypoint Exchange, and other brokers can reuse
them. Agents and MCP servers can be defined in this project or referenced from another agent network
or elsewhere in your company.

Agent assets must be A2A-compliant.

For definitions of these components, see [Agent Fabric Glossary](https://docs.mulesoft.com/agent-fabric/glossary).

## Agent Network YAML and Agent Script

An agent network project defines a structured configuration for multi-agent systems, enabling
orchestration of AI agents with external services, tools, and inter-agent communication. This format
provides a declarative way to define agent capabilities, dependencies, and service integrations.

An agent network project includes these files:

/my-agent-network-project

- exchange.json
- agent-network.yaml /brokers
  - broker1.agent

* `exchange.json`: Contains asset metadata available in Anypoint Exchange after publishing your
  agent network assets.

* `agent-network.yaml`: Contains a registry section that defines Exchange assets used in your
  project and a context section that defines connections and policies for the project.

* `.agent` files: Contain broker and node definitions and configurations that enable multi-agent
  orchestration in your project.

For more information, see [Agent Network 2.0 Project File Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-project-files).

> [!NOTE] For a complete, working example you can use as a starting point for your own agent network
> project, see
> [Example: Building an IT Investigation Broker](https://docs.mulesoft.com/agent-network/latest/agent-network-example-it-investigation-broker). The
> example walks through a fully configured `agent-network.yaml`, `exchange.json`, and `/brokers`
> directory that you can adapt to your own project.

## Agent Network Architecture

This diagram shows an agent network deployed to a shared space in CloudHub 2.0 using a single Omni
Gateway for ingress and egress. The network includes agents and MCP servers and is observed in
Anypoint Monitoring.

![an agent network deployed to a shared space in CloudHub 2 using a single Omni Gateway for ingress and egress. The network includes agents and MCP servers and is observed in Anypoint Monitoring](/mulesoft/current/en-us/agent-network/latest/_images/agent-fabric-architecture-v2-shared-space.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Publish the agentic assets to Anypoint Exchange for discovery and reuse after you define the agent network (brokers, agents, MCP servers) in the agent network YAML in Anypoint Code Builder.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Deploy the agentic assets to CloudHub 2.0 (managed in Runtime Manager).</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>Enforce policies, manage connections, and emit telemetry through a single Omni Gateway that handles both ingress to brokers/API endpoints and egress to external agents and services.<div><div data-type="NOTE">In a private space using a two-gateway configuration, policies, traffic, and data are handled by separate ingress and egress Omni Gateways.</div></div></td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>Collect logs, metrics, and traces from Omni Gateway and runtimes in Anypoint Monitoring.</td></tr></tbody></table>

## Agent Network Assets in Anypoint Exchange

When you publish an agent network project to Exchange, the project becomes an agent network asset (a
.zip of the project files), and the agentic assets in the project file register as agents or MCP
servers. Brokers publish with the agent asset type and are tagged as brokers. An LLM asset records
only the provider and contract. You set the model and connection in the agent network file. MCP
server assets are defined as `Tools` in that file.

Agent network projects support [several LLMs](#llm-support). For definitions of these asset types,
see [Agent Fabric Glossary](https://docs.mulesoft.com/agent-fabric/glossary). To learn more about the project files, see
[Agent Network YAML and Agent Script](#yaml-and-agent-script) or
[Agent Network 2.0 Project File Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-project-files).

## Large Language Models

Agent network brokers support the latest models from OpenAI, Azure OpenAI, Bedrock OpenAI,
Anthropic, Bedrock Anthropic, and Gemini, as well as model proxies.

- [OpenAI](https://developers.openai.com/api/docs/models)

- [Azure OpenAI](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models)

- [Bedrock OpenAI](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html)

  > [!NOTE] Bedrock OpenAI uses the `openai.` prefix for model names (for example,
  > `openai.gpt-5.5`), which differs from the model names used with OpenAI and Azure OpenAI.

- [Anthropic](https://platform.claude.com/docs/en/api/messages)

- [Bedrock Anthropic](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock)

- [Gemini](https://ai.google.dev/gemini-api/docs/models)

- Model proxy

  Agent network brokers only support access to OpenAI, Anthropic, and Gemini through
  [Model Router](https://docs.mulesoft.com/agent-network/latest/agent-network-model-router). Transcoding other models to OpenAI format to use in
  agent networks is not supported.

This table details requirements and recommended models.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th><strong>Model Provider</strong></th><th><strong>Required Endpoint</strong></th><th><strong>Required Capabilities</strong></th><th><strong>Suggested Models</strong></th></tr></thead><tbody><tr><td><p>OpenAI</p></td><td><p><code>/responses</code></p></td><td><div><div><ul><li><p>Reasoning</p></li><li><p>Native structured output</p></li><li><p>Function and custom tool calling</p></li></ul></div></div></td><td><div><div><ul><li><p>For lower latency: GPT-5-mini</p></li><li><p>For complex reasoning: Evaluate models</p></li></ul></div></div></td></tr><tr><td><p>Gemini</p></td><td><p><code>/generateContent</code> (Native API)</p></td><td><div><div><ul><li><p>Native Thinking (via thinkingBudget and thinkingLevel)</p></li><li><p>Native structured output (responseSchema)</p></li><li><p>Function and custom tool calling</p></li></ul></div></div></td><td><div><div><ul><li><p>For lower latency: Gemini 2.5 Flash, Gemini 2.5 Flash-Lite</p></li><li><p>For complex reasoning: Gemini 3 Pro (Deep Think capabilities)</p></li></ul></div></div></td></tr><tr><td><p>Anthropic</p></td><td><p><code>/v1/messages</code> (Messages API)</p></td><td><div><div><ul><li><p>Extended thinking</p></li><li><p>Native structured output</p></li><li><p>Tool calling</p></li></ul></div></div></td><td><div><div><ul><li><p>Claude 4.7 or newer</p></li></ul></div></div></td></tr><tr><td><p>Bedrock Anthropic</p></td><td><p><code>/anthropic/v1/messages</code> (Messages API)</p></td><td><div><div><ul><li><p>Extended thinking</p></li><li><p>Structured output</p></li><li><p>Tool calling</p></li></ul></div></div></td><td><div><div><ul><li><p>Claude 4.7 or newer</p></li></ul></div></div></td></tr></tbody></table>

Agent networks support text-based messages and responses. Image and binary message types aren’t
supported.

For configuration options, see the [LLM Section](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference#llm-section) of the
Agent Script file reference.

## A2A Protocol in Agent Networks

The Agent2Agent (A2A) Protocol governs agent-to-agent communication and powers orchestration,
observability, and governance features in agent networks. For more information, see
[Use A2A Protocol in Agent Networks](https://docs.mulesoft.com/agent-network/latest/agent-network-a2a).

## See Also

- [Get Started with Agent Networks](https://docs.mulesoft.com/agent-network/latest/agent-network-get-started)

- [Create Agent Networks](https://docs.mulesoft.com/agent-network/latest/agent-network-create)

- [Agent Network 2.0 Project File Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-project-files)

- [Agent Fabric Overview](https://docs.mulesoft.com/agent-fabric/)

- [Agent Fabric Glossary](https://docs.mulesoft.com/agent-fabric/glossary)
