---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c30d247b749bf6811424f29511e2040c3a1d1dddc835afc5020557cdf34842e2
title: Build Agent Networks for Agent Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-network/1.0/agent-network-overview.md
canonical_url: https://docs.mulesoft.com/agent-network/1.0/agent-network-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 419760c162bcfc721ec13c6e261847cd2202f2c643ea2f3c3f566d108fac7c94
description: MuleSoft Documentation Site
products:
  - Build Agent Networks
release: "1.0"
latest: false
---
---
product: Build Agent Networks
version: 1.0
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

At the start of a new agent network project, we provide a YAML template to give you a head start.
You can use MuleSoft Vibes to configure your network, publish the assets to Anypoint Exchange, and
deploy your agent network instance.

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

## Example Use Case: Employee Onboarding

In this example, the goal is to seamlessly activate a new hire across HR, IT, Security, and
Facilities with a single, policy‑governed experience.

Here’s how it works:

- Discover

  Publish existing agents and tools (HRIS, Identity, ITSM, Payroll, Facilities, LMS) in Anypoint
  Exchange for reuse.

- Orchestrate

  An agent broker decomposes the task of onboarding the new hire (create HR record, provision
  identity, assign hardware, grant app access, enroll in benefits and training), calling MCP and A2A
  agents as needed, with human‑in‑the‑loop approvals where required.

- Govern

  Omni Gateway enforces authentication, least‑privilege access, and guardrails. API Manager policies
  ensure consistent controls across all calls and data exchanges.

- Observe

  Monitoring and traces (beta) give end‑to‑end visibility into progress, failures, and latency.
  Visualization shows which agents interacted and where bottlenecks occurred.

- Reuse

  The onboarding definition (YAML) is versioned and shareable, enabling rapid adaptation for roles,
  regions, or subsidiaries without rebuilding flows.

- Trust and Compliance

  Centralized credentials, audit trails, and policy inheritance support security, privacy, and
  regulatory requirements (PII handling, approvals, and separation of duties).

With this experience, you get faster time‑to‑productivity, fewer handoffs, lower error rates, and a
consistent new‑hire experience across the enterprise.

## Agent Network Components

An agent network connects agents, brokers, LLMs, and MCP servers. Agent networks use LLMs for
reasoning and planning and integrate with Anypoint Connector for MCP (Model Context Protocol) and
Anypoint Connector for Agent2Agent (A2A) communication.

In version 1.0, a broker is defined by the agents and MCP servers it can call, and you reference
that broker in the agent network YAML. Agents and MCP servers can be defined in this project or
referenced from another agent network or elsewhere in your company. After you publish, brokers
appear as specialized agents in Anypoint Exchange and other brokers can reuse them.

Agent assets must be A2A-compliant.

For definitions of these components, see [Agent Fabric Glossary](https://docs.mulesoft.com/agent-fabric/glossary).

### Agent Networks in Anypoint Code Builder

When you create agent networks, the Anypoint Code Builder canvas shows the brokers, agents, and MCP
servers you’ve configured.

![Anypoint Code Builder canvas showing brokers, agents, and MCP servers](/mulesoft/current/en-us/agent-network/1.0/_images/af-agent-network-canvas.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The <strong>Brokers</strong> component groups brokers defined locally in your agent network YAML. It can include assets defined locally within the project and assets previously published to Anypoint Exchange, either by your organization or third parties.<div><p>Brokers can reference other brokers defined within the project.</p></div><div><p>Agent network projects don’t require brokers. They can contain only agents and MCP servers defined within the agent network project.</p></div></td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The <strong>Agents</strong> component groups agents defined locally in your agent network YAML.<div><p>These agents will be published to Exchange.</p></div></td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>The <strong>MCP Servers</strong> component groups MCP servers defined locally in your agent network YAML.<div><p>These servers will be published to Exchange.</p></div></td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>An asset that has been defined within this agent network project.<div><p>The asset might also be published to Exchange.</p></div></td></tr><tr><td><i data-value="5"></i><b>5</b></td><td>An asset that has been added to this agent network project from Exchange.</td></tr></tbody></table>

## Agent Network Architecture

This diagram shows an agent network with agents and MCP servers, traffic through Omni Gateway,
governed by API Manager, and observed in Anypoint Monitoring and Agent Visualizer.

![Agent Fabric showing agents and MCP servers defined in YAML and published to Exchange](/mulesoft/current/en-us/agent-network/1.0/_images/agent-fabric-architecture.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Publish the agentic assets to Anypoint Exchange for discovery and reuse after you define the agent network (brokers, agents, MCP servers) in the agent network YAML in Anypoint Code Builder.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Deploy the agentic assets to CloudHub 2.0 (managed in Runtime Manager).</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>Enforce policies on incoming traffic to the network with an ingress Omni Gateway, which sits in front of brokers and API endpoints.</td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>Enforce policies, manage connections, and emit telemetry data with an egress Omni Gateway, which sits on outbound paths from brokers and agents to external agents and services.<div><div data-type="NOTE">In a shared space, or in a private space using a single-gateway configuration, callouts policies, traffic, and data are handled by one Omni Gateway.</div></div></td></tr><tr><td><i data-value="5"></i><b>5</b></td><td>Collect logs, metrics, and traces from Omni Gateway and runtimes in Anypoint Monitoring.</td></tr></tbody></table>

## Large Language Models

Agent network brokers support the latest Gemini and OpenAI models and LLM Proxies.

- Azure OpenAI and OpenAI API:

  - GPT-5.2

  - GPT-5.2 Pro

  - GPT-5-mini

  - GPT-5 nano

  - GPT-5

    For more information about these models, see the
    [OpenAI](https://developers.openai.com/api/docs/models) documentation.

- Gemini API:

  - Gemini 2.5 Pro

  - Gemini 2.5 Flash-Lite

  - Gemini 2.5 Flash

  - Gemini 3 Flash

  - Gemini 3 Pro

    For more information about these models, see the
    [Gemini](https://ai.google.dev/gemini-api/docs/models) documentation.

- LLM Proxy:

  LLM Proxy provides a unified endpoint for multiple LLM providers including Gemini, OpenAI, Bedrock
  (Anthropic Claude models), and NVIDIA Nemotron. To find the supported models, see
  [LLM Proxy Supported LLM Providers](https://docs.mulesoft.com/agent-fabric/model-proxy#supported-llm-providers).

This table details the requirements and recommended models.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th><strong>Model Provider</strong></th><th><strong>Required Endpoint</strong></th><th><strong>Required Capabilities</strong></th><th><strong>Suggested Models</strong></th></tr></thead><tbody><tr><td><p>OpenAI</p></td><td><p><code>/responses</code></p></td><td><div><div><ul><li><p>Reasoning</p></li><li><p>Native structured output</p></li><li><p>Function and custom tool calling</p></li></ul></div></div></td><td><div><div><ul><li><p>For lower latency: GPT-5-mini</p></li><li><p>For complex reasoning: Evaluate models</p></li></ul></div></div></td></tr><tr><td><p>Gemini</p></td><td><p><code>/generateContent</code> (Native API)</p></td><td><div><div><ul><li><p>Native Thinking (via thinkingBudget and thinkingLevel)</p></li><li><p>Native structured output (responseSchema)</p></li><li><p>Function and custom tool calling</p></li></ul></div></div></td><td><div><div><ul><li><p>For lower latency: Gemini 2.5 Flash, Gemini 2.5 Flash-Lite</p></li><li><p>For complex reasoning: Gemini 3 Pro (Deep Think capabilities)</p></li></ul></div></div></td></tr></tbody></table>

Agent networks support text-based messages and responses. Image and binary message types aren’t
supported.

## A2A Protocol

The Agent2Agent (A2A) Protocol governs agent-to-agent communication. This protocol powers
orchestration, observability, and governance features in agent networks. MuleSoft supports v0.3.0 of
the A2A Protocol Specification.

### Context and Task ID Scoping in Agent Networks

In MuleSoft agent networks, the brokers receiving a request always generate a `contextId` and
`taskId`. These IDs define the state and scope of a specific conversation between two agents. A
`taskId` is always matched to a `contextId`, but a `contextId` can exist without a `taskId`.

In a multi-agent network, a client sends a request to Broker\_1 and Broker\_1 generates the
necessary IDs for that request. When Broker\_1 sends a new request to the next broker or non-broker
agent in line, that broker or non-broker agent establishes a unique `contextId` and `taskId` for the
new request.

> [!NOTE] It is not mandatory for non-broker agents to generate a `contextId` and `taskId` when
> receiving requests from a client.

Consider a network with a client and two brokers (1 and 2).

- The IDs used between the client and Broker\_1 are independent of the IDs used between Broker\_1
  and Broker\_2.

- When Broker\_1 delegates a task to Broker\_2, Broker\_2 (acting as a server) generates its own
  `contextId` and `taskId`.

- Broker\_1 is responsible for maintaining a mapping between its own upstream `taskId` (used to
  respond to its client) and the downstream `taskId` it’s tracking with Broker\_2.

- If Broker\_2 requires more information (if it returns `status: input-required`), it provides a
  `contextId` and `taskId` to Broker\_1. Broker\_1 uses these IDs to provide the requested input to
  Broker\_2. The client never sees Broker\_2’s internal IDs.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Relationship</th><th>Role</th><th>Logic</th></tr></thead><tbody><tr><td><p>Client → Broker_1</p></td><td><p>Broker_1 is server</p></td><td><p>Generates <code>contextId_1</code> and <code>taskId_1</code> for the client.</p></td></tr><tr><td><p>Agent A → Broker_2</p></td><td><p>Broker_2 is server</p></td><td><p>Generates <code>contextId_2</code> and <code>taskId_2</code> for Broker_1.</p></td></tr><tr><td><p>Network broker</p></td><td><p>Broker_1</p></td><td><p>Broker_1 maps <code>contextId_1</code> and <code>taskId_1</code> to <code>contextId_2</code> and <code>taskId_2</code>.</p></td></tr></tbody></table>

For more information, see
[Life of a Task - Group Related Interactions](https://a2a-protocol.org/v0.3.0/topics/life-of-a-task/#group-related-interactions).

> [!NOTE] Agent networks don’t support streaming with Server-Sent Events (SSE).

## See Also

- [Get Started with Agent Networks](https://docs.mulesoft.com/agent-network/1.0/agent-network-get-started)

- [Agent Fabric Glossary](https://docs.mulesoft.com/agent-fabric/glossary)
