---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d716b11908d808afe119c0e098c199f0a63565abf877ab44f181ba2af039f488
title: Agent Fabric Glossary
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/glossary.md
canonical_url: https://docs.mulesoft.com/agent-fabric/glossary
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 138ed85dcb1b757a54cf93039f34be0866fdd9d02257e4e282cc5618e2a7bf3d
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: agent fabric, enhanced experience, glossary, terminology, definitions, governance, cost control, registry, portfolio, enhanced experience, mulesoft platform, key terms
---

# Agent Fabric Glossary

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Agent Fabric uses a consistent set of terms across the registry, governance, security, cost control,
instance management, and agentic experiences. Clear definitions help you apply the right concepts
when registering assets, configuring strategies, setting budgets, and managing instances.

A2A bridge

An A2A-compliant server that sits in front of a non-A2A [source agent](#source-agent), translating
between the A2A protocol and the agent’s native protocol. It runs as a chain of policies on an Omni
Gateway, so agents on platforms such as Salesforce Agentforce become discoverable and governable.
See [Make an Agent A2A-Compliant](https://docs.mulesoft.com/agent-fabric/services-create-a2a-bridge).

A2A bridge card

The A2A agent card that a bridge publishes. It’s derived from the source agent’s card plus any
capabilities added by the bridge and any customizations you make. Bridge capabilities are set and
locked by the platform, so the card doesn’t advertise a capability the bridge can’t honor. See
[Make an Agent A2A-Compliant](https://docs.mulesoft.com/agent-fabric/services-create-a2a-bridge).

A2A endpoint

An endpoint that exposes an agent’s capabilities using the Agent-to-Agent (A2A) protocol. Point to
an A2A endpoint during agent registration to fetch the agent card automatically. See
[Register Services Manually](https://docs.mulesoft.com/agent-fabric/services-register-manually).

Activity log (policy operations)

The **Activity log** tab on an API instance, which lists recent policy operations and their status
(running, completed, or failed). Because policy changes on an external gateway run asynchronously,
use the activity log to confirm what happened on the gateway. See
[Track Policy Operations in the Activity Log](https://docs.mulesoft.com/agent-fabric/policies-activity-log).

Agent

An autonomous software component that uses goals, context, and tools, often through an LLM, to act
on behalf of a user or system. Register an agent in the Agents catalog through an A2A endpoint or
agent card to govern it and manage its instances. See
[Register Services Manually](https://docs.mulesoft.com/agent-fabric/services-register-manually).

Agent broker

The terms "agent broker", "broker", and "agent network" are often used interchangeably. See
[broker](#broker) and [agent network](#agent-network).

Agent card

A metadata file that describes an agent’s capabilities, endpoint, and connection details. Upload an
agent card during manual registration, or point to an A2A endpoint to fetch it automatically. See
[Register Services Manually](https://docs.mulesoft.com/agent-fabric/services-register-manually).

Agent Kill Switch

A model proxy policy that blocks a quarantined agent’s access to the model proxy. It uses the same
**Agent Identity Selector** as Rogue Agent Detection, so the identity that detection flags is the
one the kill switch blocks until you review and unblock it. See
[Detect and Contain Rogue Agents](https://docs.mulesoft.com/agent-fabric/rogue-agents-detect-and-contain).

Agent network

A coordinated group of agents, brokers, LLMs, and MCP servers that defines, validates, and executes
agentic processes across your enterprise. The terms "agent network", "broker", and "agent broker"
are often used interchangeably. An `agent-network.yaml` file contains a registry section that
defines Exchange assets used in an agent network project and a context section that defines
connections and policies for the project. See [Overview of Agent Networks](https://docs.mulesoft.com/agent-network-home/).

Agent Script

The language you use to define a broker and its nodes. Agent Script files contain broker and node
definitions and configurations that enable multi-agent orchestration in a project. See
[Agent Script Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference).

Akamai security findings

Security issues detected by Akamai API Security through live traffic inspection and shown in the
**Conformance** tab of a governance strategy alongside governance rule results. Critical and High
findings map to violations, Medium to warnings, and Low and Info to informational findings. See
[risk correlation](#risk-correlation),
[Correlate Risk Using Akamai API Security](https://docs.mulesoft.com/agent-fabric/akamai-risk-correlation), and
[Work with Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-work-with-strategies).

API

A service defined by a formal specification and managed in the **APIs** catalog. Register APIs
manually with a spec file or import them through provider scanners. See
[Register Services Manually](https://docs.mulesoft.com/agent-fabric/services-register-manually).

Automated Policy

A governance strategy type that enforces requirements at the gateway or runtime layer by
auto-attaching its policies to every API in the strategy’s scope. Contrast with [control](#control),
which validates and reports. See [Create Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-create-strategy).

Broker

Also called an agent broker. An agent that orchestrates other agents, MCP servers, and LLMs to
complete a task. In agent network 2.0, you define a broker as a graph of nodes in Agent Script,
combining deterministic steps with LLM reasoning ([guided determinism](#guided-determinism)). Each
broker exposes an A2A interface. See
[Build Agent Networks for Agent Fabric](https://docs.mulesoft.com/agent-network/latest/agent-network-overview).

Budget

A recurring limit on a model wallet’s usage of one LLM provider and model, measured in spend (US
dollars) or tokens per day, week, or month. When the limit is reached, the model proxy blocks
further requests. Enforcement is approximate, so usage can briefly exceed a limit. See
[Manage Costs and Token Usage](https://docs.mulesoft.com/agent-fabric/costs-manage) and
[Cap Spend for Callers of Model Proxies](https://docs.mulesoft.com/agent-fabric/model-wallets-manage).

Catalog

A typed list in the registry (**Portfolio**) that holds the services of one kind: **Agents**, **MCP
Servers**, **Model Proxies**, **APIs**, **Data**, and **Gateways**. Services are added to a catalog
through discovery or manual registration. See
[Add Services to Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-add-to-portfolio).

Conformance report

A view that shows how a service measures against the governance strategies that apply to it. The
conformance report is in the **Conformance** tab of an agent, API, or MCP server. Results are
grouped as violations, warnings, and informational findings, and each service is conformant,
nonconformant, or pending. See [Work with Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-work-with-strategies).

Connection (agent network)

A definition for a connection in the `context` section of the `agent-network.yaml` file that tells a
broker how to reach an agent, MCP server, or LLM that it calls. Its kind is `a2a`, `mcp`, or `llm`.
See [context section](#context-section-agent-network) and
[Agent Network (2.0) YAML Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference).

Context section (agent network)

The `context` section of the `agent-network.yaml` file. It holds reusable definitions that the file
uses but doesn’t publish to the registry, mainly [connections](#connection-agent-network) and
policies. See
[Agent Network (2.0) YAML Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference).

Control

A governance strategy type that validates services against rulesets and reports the results in
conformance reports. In the enhanced experience, existing Anypoint Platform governance profiles
appear as controls. The interface and MCP tools also call this type a guardrail. Contrast with
[automated policy](#automated-policy). See
[Create Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-create-strategy).

Cost control

The Agent Fabric capabilities for managing what AI traffic costs, including seeing spend (model
costs and token usage reports), reducing spend with optimization policies
([semantic caching](#semantic-caching) and [semantic routing](#semantic-routing-service)), capping
spend with [model wallets](#model-wallet), and adding [budgets](#budget). The model proxy is the
enforcement point, so traffic that bypasses the model proxy isn’t covered. Cost control is related
to, but separate from, [governance](#governance). See [Manage Costs and Token Usage](https://docs.mulesoft.com/agent-fabric/costs-manage).

Cost Management

Use **Governance > Cost Management** to see what AI traffic costs and act on it. Set budgets to cap
spend and apply optimization policies to reduce token use. See
[Manage Costs and Token Usage](https://docs.mulesoft.com/agent-fabric/costs-manage).

Cross-gateway conformance

A unified view of compliance status across APIs hosted on Anypoint Platform gateways and connected
third-party provider gateways. Access cross-gateway conformance from the **Governed Services** tab
of an active governance strategy. See
[Monitor Cross-Gateway Conformance](https://docs.mulesoft.com/agent-fabric/governance-monitor-cross-gateway-conformance).

Custom LLM provider

An LLM provider that isn’t built in, which you add by publishing an `llm-metadata.json` asset to
Anypoint Exchange so model proxies can route to it. See
[Publishing Custom LLM Providers to Anypoint Exchange](https://docs.mulesoft.com/agent-fabric/model-proxy-publish-custom-llm-metadata).

Data asset

A catalog source and its metadata imported from Informatica Cloud Data Governance and Catalog (CDGC)
into the **Data** catalog of the registry. CDGC remains the system of record, so you can’t edit data
asset metadata in Agent Fabric. See [View Data Assets in the Data Catalog](https://docs.mulesoft.com/agent-fabric/data-assets-view).

Data catalog

The **Data** catalog in **Portfolio** that lists data assets imported from Informatica CDGC. Open a
data asset to review its **Overview** and **Hierarchy** tabs. See
[View Data Assets in the Data Catalog](https://docs.mulesoft.com/agent-fabric/data-assets-view).

Discovery

The automated finding of [services](#service) by a scanner, which registers them in the matching
catalog. Discovery runs on a schedule or on demand (**Run Discovery Scan**). Scanners connected with
policy read access also discover the policies already applied to each API. The alternative to
discovery is [manual registration](#manual-registration). See
[Run and Manage Scanners](https://docs.mulesoft.com/agent-fabric/scanners-manage).

Edge

A connection from one node to the next in a broker graph, defined by a transition in a node’s
`on_exit` or by a route in a router node. See
[Agent Script Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference).

Enhanced experience

The MuleSoft UI for managing your AI registry, including governance, instance management,
observability, and agentic experiences. See [Get Started with Agent Fabric](https://docs.mulesoft.com/agent-fabric/get-started).

External gateway provider

A third-party API gateway connected through a provider scanner whose policies you can manage from
Anypoint Platform. Supported providers include Google Apigee, Azure API Management, and Kong
Gateway, with partial support for Amazon API Gateway. Policy management reuses the scanner
connection’s credentials. See [Apply and Manage Policies](https://docs.mulesoft.com/agent-fabric/policies-apply-manage).

External vault

A connection to your cloud secrets manager (AWS Secrets Manager, Microsoft Azure Key Vault, or
HashiCorp Vault) configured under **Platform** > **Providers**. MuleSoft stores only secret
metadata, such as names and paths, and resolves values from the vault when needed. Secret values are
never stored, displayed, or logged. See [Use Credentials Stored in External Vaults](https://docs.mulesoft.com/agent-fabric/vaults-manage).

Gateway

A runtime component that proxies traffic to backend services while enforcing policies. In the
registry, the **Gateways** catalog lists the gateways you can use. Supported types include
[Omni Gateway](#omni-gateway) (managed or self-managed) and external gateways. Gateways have no
**Instances** tab. See [Add Services to Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-add-to-portfolio).

Governance

In Agent Fabric, define standards for your services once and apply them across the registry through
governance strategies. Design-time governance validates services against your rules and reports
conformance. Runtime governance enforces policies on live traffic at the gateway. It applies to
agents, APIs, and MCP servers. [Security](#security) and [cost control](#cost-control) are related
to governance, but they are separate capabilities. See
[Govern Services in Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-govern) and
[Work with Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-work-with-strategies).

Governance coverage

The portion of the registry that at least one governance strategy governs. If a service has low
governance coverage, it’s operating without conformance checks or policy enforcement. See
[Manage Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-manage-strategies).

Governance strategy

A named, typed set of requirements that you apply to a defined group of services. A strategy has a
type ([control](#control) or [automated policy](#automated-policy)), a scope, the rules or policies
to apply, and a status of active, disabled, or draft. See
[Work with Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-work-with-strategies),
[Create Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-create-strategy), and
[Manage Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-manage-strategies).

Governed scope

The set of services that a governance strategy evaluates or enforces against, defined by filters
such as service type, tags, categories, and instance status. Check it with **Preview Governed
Scope**. See [Create Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-create-strategy).

Guided determinism

The pattern that broker graphs use to combine LLM reasoning and fixed logic. LLM nodes handle
open-ended judgment, such as classification, and deterministic nodes run the predefined paths that
follow, so the overall flow stays predictable. See
[Build Agent Networks for Agent Fabric](https://docs.mulesoft.com/agent-network/latest/agent-network-overview).

Home

Your at-a-glance view of the registry: how many services you have discovered, consumed, and
governed, which scanners are connected, and where to add more services. It’s the landing page of the
enhanced experience, and you return to it from the **Home** navigation item. See
[View Your Portfolio](https://docs.mulesoft.com/agent-fabric/registry-overview).

Injection point

Where a policy runs relative to the request and response (for example, request or response on
Apigee, or inbound, outbound, and backend on Azure API Management). Each policy template declares
which injection points it allows. See
[Provider Support and Limitations for Policies](https://docs.mulesoft.com/agent-fabric/policies-provider-reference).

Instance

A deployed version of a service on a specific gateway or runtime. Instances receive traffic on the
Instance URL and proxy requests to the Target URL. APIs, agents, and MCP servers can have instances,
which you add from the service’s **Instances** tab. A [model proxy](#model-proxy) is a single
deployed instance and has no **Instances** tab. See
[Create and Manage Instances of Services](https://docs.mulesoft.com/agent-fabric/instances-add).

LLM

A large language model (LLM) is a foundational AI model trained on massive text datasets to
recognize patterns, generate human-like text, and perform complex reasoning. Within automated
workflows, LLMs enable software agents to interpret context, make decisions, and coordinate
multi-step tasks.

LLM provider

The vendor that hosts an LLM, such as OpenAI, Azure OpenAI, Google Gemini, Anthropic, or Amazon
Bedrock. A model proxy route targets a provider and a model, and [model costs](#model-costs),
[budgets](#budget), and spend breakdowns are tracked per provider and model. Don’t confuse an LLM
provider with a [provider](#provider) connection, which links the enhanced experience to a platform
for discovery or secrets. See [Create Model Proxies](https://docs.mulesoft.com/agent-fabric/model-proxy-create-model-proxy).

LLM Token Rate Limit policy

A policy you apply to a model proxy to limit token usage. Use it to limit consumption directly at
the proxy, in addition to wallet budgets. The Rate Limiting SLA policy isn’t supported on model
proxies. See [View Token Usage and Model Proxy Metrics](https://docs.mulesoft.com/agent-fabric/model-proxy-token-reports).

Managed instance

An instance backed by [Omni Gateway](#omni-gateway), which enables full policy enforcement,
authentication, and monitoring integration. See
[Create and Manage Instances of Services](https://docs.mulesoft.com/agent-fabric/instances-add).

Manual registration

Adding a service to a catalog yourself, rather than waiting for a scanner to discover it, by
providing metadata, a specification file, an endpoint, or an agent card (**Register Manually**).
Gateways and data assets can’t be registered manually. See
[Register Services Manually](https://docs.mulesoft.com/agent-fabric/services-register-manually).

MCP Bridge

The capability that creates an MCP server from an existing API or SaaS system without custom code.
Each exposed operation becomes an MCP tool, and the new server is added to the registry
automatically. See [Create MCP Servers with MCP Bridge](https://docs.mulesoft.com/agent-fabric/services-create-mcp-server).

MCP server

A service that implements the Model Context Protocol (MCP) and exposes tools and data so AI clients
and LLMs can call external capabilities. Create one from an existing API, register it, or import it
with a provider scanner. In an agent network, define it in `registry.mcps` or reference one defined
elsewhere. See [Create MCP Servers with MCP Bridge](https://docs.mulesoft.com/agent-fabric/services-create-mcp-server).

MCP Tool Mapping

An optimization policy for MCP servers that redefines tool names and descriptions to reduce prompt
complexity and improve how well the LLM understands the tools. Apply it from the **Optimizations**
tab of **Cost Management**. See [Manage Costs and Token Usage](https://docs.mulesoft.com/agent-fabric/costs-manage).

Model costs

The price per one million input and output tokens that you set for each model on the **Models**
page. Model costs convert token usage into dollars, so dollar views and spend budgets depend on
them. Cost accrues only from the time you set rates. See
[Set Model Costs for Spend Tracking](https://docs.mulesoft.com/agent-fabric/models-costs-manage).

Model proxy

A gateway-backed service that routes requests to a large language model. It runs on an Omni Gateway,
registers in the Model Proxies catalog, supports policies, caching, semantic routing, and token
usage monitoring, and is the enforcement point for cost control. Agent network brokers reach one
through a [Model Router](#model-router). See [Create and Manage Model Proxies](https://docs.mulesoft.com/agent-fabric/model-proxy).

Model Router

A model proxy with a model-based routing strategy that a broker uses as its LLM provider. Declare it
in `registry.llms` with an `inputFormat` that matches the underlying model, and add an `llm`
connection to its URL. See
[Configure a Model Router for an Agent Broker](https://docs.mulesoft.com/agent-network/latest/agent-network-model-router).

Model wallet

A record that identifies a caller of a model proxy and caps that caller’s spend or token use. A
wallet has a system-generated client ID and the JWT claims that a caller’s token must carry to match
it, and it holds the caller’s [budgets](#budget). A wallet limits spend. It doesn’t grant or deny
access to the proxy. Wallets require an identity provider that issues JWTs. See
[Cap Spend for Callers of Model Proxies](https://docs.mulesoft.com/agent-fabric/model-wallets-manage).

MuleSoft Agent

The AI assistant in the enhanced experience, which you use from any page to navigate, search, and
manage the registry in natural language. It’s also available in Slack. Slackbot is a separate
assistant. See [Use the MuleSoft Agent](https://docs.mulesoft.com/agent-fabric/ai-assistant-use).

Native policy

A policy that exists on a provider’s own gateway in the provider’s own format. An
[open policy](#open-policy) is translated into native policies when you apply it, and scanners with
policy read access discover native policies that were applied outside Agent Fabric. See
[Manage Policies on Gateway Providers](https://docs.mulesoft.com/agent-fabric/policies-overview).

Node

A step in a broker graph. Subagent, orchestrator, and generator nodes use an LLM. Executor, handoff,
and router nodes run deterministically, and an echo node sends a response to the client. Each node
moves to the next with a transition. See
[Agent Script Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference).

Observability

The ability to understand the health and behavior of your services across the organization, not just
one service at a time. Observability brings together dashboards, reports, and notifications so you
can compare a service’s monitoring signals with broader traffic patterns. It requires your
administrator to connect an observability backend. See
[Monitor Services in Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-monitor).

Omni Gateway

A gateway that sits in front of your agents, MCP servers, APIs, and LLM traffic and applies
authentication, monitoring, and policies to every request. It’s the enforcement point for Agent
Fabric. You deploy it as a managed or self-managed gateway. MuleSoft hosts a managed gateway on
CloudHub 2.0 or Runtime Fabric, and you deploy it from Runtime Manager. MuleSoft handles its
maintenance and infrastructure. You install and operate a self-managed gateway on your own
infrastructure, in either Connected Mode or Local Mode. See
[Get Started with Agent Fabric](https://docs.mulesoft.com/agent-fabric/get-started) and [Omni Gateway Overview](https://docs.mulesoft.com/gateway/latest/).

Open policy

A provider-agnostic policy you configure once and apply across gateway providers such as Google
Apigee, Azure API Management, Kong Gateway, Amazon API Gateway, and Omni Gateway. MuleSoft
translates it into each provider’s native policy, so after you apply it only native policies remain.
Earlier procedures and tool names call it a universal policy or a canonical policy. See
[Open Policies](https://docs.mulesoft.com/agent-fabric/policies-open).

Optimization policy

A policy that reduces token consumption and cost for an instance without changing what it does, such
as MCP Tool Mapping for MCP servers, Clean Responses for agents, and Semantic Caching for model
proxies. **Cost Management** shows each policy’s potential savings, which are directional estimates.
See [Manage Costs and Token Usage](https://docs.mulesoft.com/agent-fabric/costs-manage).

Platform MCP server

The MCP server that exposes enhanced experience capabilities to MCP clients such as Claude Desktop
and Slackbot. Use it to work with the registry and governance from a supported client. This server
is also called the MuleSoft Platform MCP Server. See
[Connect the Enhanced Experience to Claude Desktop](https://docs.mulesoft.com/agent-fabric/claude-desktop-connect).

Playground

A built-in way to test a registered service from the registry, without a separate client. The API
playground sends requests to REST APIs that have a deployed instance, and the MCP playground lets
you try an MCP server’s tools. See [Test Services with Playgrounds](https://docs.mulesoft.com/agent-fabric/playground-overview).

Policy Library

The catalog of open policies, grouped by domain such as access and security, compliance and
observability, data privacy and integrity, and performance and cost. Open it from an instance’s
**Apply Policy** action to apply a policy to specific instances, or from a governance strategy to
apply it to every service in the strategy’s scope. See
[Apply Open Policies](https://docs.mulesoft.com/agent-fabric/governance-policy-library-apply).

Portfolio

The name of the registry in the UI. See [registry](#registry) and
[View Your Portfolio](https://docs.mulesoft.com/agent-fabric/registry-overview).

Prompt topic

A named group of example prompts (utterances) that a semantic routing service matches requests
against. A route can be tied to a topic to send matching requests to a chosen model, and a semantic
prompt guard can use topics to block requests. See
[Configure Semantic Routing Services](https://docs.mulesoft.com/agent-fabric/model-proxy-semantic-service).

Provider

An external cloud platform connected to Agent Fabric for automated service discovery and import, or
for an external vault. Configure providers under **Platform** > **Providers**. In model proxy pages,
"provider" instead means an [LLM provider](#llm-provider). See
[View and Manage Provider Connections](https://docs.mulesoft.com/agent-fabric/providers-manage).

Quarantine

The action that stops a flagged agent by blocking its access to every model proxy that uses the
Agent Kill Switch policy. Quarantine starts only after a person reviews the flag, and you can
reverse it by restoring the agent’s model access. The action is recorded in an audit log. See
[Detect and Contain Rogue Agents](https://docs.mulesoft.com/agent-fabric/rogue-agents-detect-and-contain).

Registry

This is also called the Portfolio. It’s a single inventory of the agents, MCP servers, APIs, model
proxies, data assets, and gateways in your organization, regardless of which platform built them.
Services enter through discovery by scanners or manual registration, and each type has its own
[catalog](#catalog). Don’t confuse it with the [registry section](#registry-section-agent-network)
of an agent network project. See [View Your Portfolio](https://docs.mulesoft.com/agent-fabric/registry-overview).

Registry section (agent network)

The `registry` section of `agent-network.yaml` defines the agents, MCP servers, and LLMs that a
project creates and publishes to Exchange. Connections and policies go in the
[context section](#context-section-agent-network). This is different from the Agent Fabric
[registry](#registry). See
[Agent Network (2.0) YAML Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference).

Risk correlation

The mapping of external security findings, risk scores, and incidents from Akamai API Security onto
services already in the registry. The Akamai scanner correlates data and doesn’t import services. It
depends on a correlation policy on the gateway that stamps headers, so Akamai can match traffic to
the right API. See [Correlate Risk Using Akamai API Security](https://docs.mulesoft.com/agent-fabric/akamai-risk-correlation).

Rogue agent

A compromised, misconfigured, or malfunctioning agent that can leak sensitive data, take
unauthorized actions, or run up costs. Agent Fabric detects rogue agent behavior with the Rogue
Agent Detection policy and contains it with the Agent Kill Switch policy. See
[Detect and Contain Rogue Agents](https://docs.mulesoft.com/agent-fabric/rogue-agents-detect-and-contain).

Rogue Agent Detection

A model proxy policy that checks agent traffic against anomaly rules, such as PII leaks or prompt
injection, and flags risky behavior for human review. Detection never acts on its own. The policy
uses extra inference calls, so it increases token usage. See
[Detect and Contain Rogue Agents](https://docs.mulesoft.com/agent-fabric/rogue-agents-detect-and-contain).

Ruleset

A set of rules that a control evaluates a service against. A [control](#control) can combine
rulesets (custom or out of the box) with others, and you can author rulesets as code from an IDE.
See [Create Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-create-strategy).

Scanner

A configured connection between Agent Fabric and a supported cloud provider. When it runs, on a
schedule or on demand, it discovers [services](#service) and registers them in the matching catalog.
The Akamai API Security scanner instead correlates risk data to existing services, and the
Informatica CDGC scanner imports data assets only. See
[Enable Automated Service Discovery](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers).

Secret

A credential stored in your external vault, such as an API key. Agent Fabric tracks secret metadata
(name, path, usage, and last-rotated time) and can reference a secret from a model proxy’s
authentication configuration, so keys stay in your external secrets manager. See
[Use Credentials Stored in External Vaults](https://docs.mulesoft.com/agent-fabric/vaults-manage).

Security

Protection against leaked credentials, open vulnerabilities, and compromised agents. In Agent
Fabric, security includes external vaults, risk correlation with Akamai API Security, and rogue
agent detection and containment. The **Governance** > **Security** page holds the review queue of
flagged agents. You can apply security policies through governance strategies, but security is a
separate capability from governance. See [Secure Services in Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-secure).

Semantic caching

A model proxy capability that stores LLM responses and returns a cached response when a new request
is semantically similar to an earlier one, instead of calling the LLM provider again. It reduces
latency and cost, and it requires a semantic caching service. See
[Configure Semantic Caching Services](https://docs.mulesoft.com/agent-fabric/model-proxy-semantic-caching-service).

Semantic caching service

The configuration that powers semantic caching for a model proxy. It specifies an embedding
provider, a vector database, an object store, a time to live, and a similarity threshold. See
[Configure Semantic Caching Services](https://docs.mulesoft.com/agent-fabric/model-proxy-semantic-caching-service).

Semantic routing service

The configuration that lets a model proxy route a request by meaning. It matches requests against
prompt topics you define and sends them to the best-matching model route. The semantic routing
service can block topics through a semantic prompt guard. See
[Configure Semantic Routing Services](https://docs.mulesoft.com/agent-fabric/model-proxy-semantic-service).

Semantic service

A service that applies context-aware matching to model proxy requests. The two kinds are the
[semantic routing service](#semantic-routing-service) and the
[semantic caching service](#semantic-caching-service). See
[Configure Semantic Routing Services](https://docs.mulesoft.com/agent-fabric/model-proxy-semantic-service) and
[Configure Semantic Caching Services](https://docs.mulesoft.com/agent-fabric/model-proxy-semantic-caching-service).

Service

The general term for anything you manage in the registry catalogs: an agent, API, MCP server, or
model proxy. Gateways and data assets are also listed in catalogs, but they behave differently. For
example, gateways don’t have instances or governance tabs. See
[Add Services to Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-add-to-portfolio).

Slackbot

The native Slack assistant that connects to the MuleSoft Platform MCP Server to answer questions
about the MuleSoft platform from within Slack. Slackbot is separate from the MuleSoft Agent, which
handles management tasks and notifications. See
[Integrate the Enhanced Experience with Slack](https://docs.mulesoft.com/agent-fabric/slack-integrate).

Source agent

An existing agent, built on a platform that isn’t natively A2A-compliant, that you make
A2A-compliant by creating an A2A bridge in front of it. The bridge derives its A2A card from the
source agent without modifying the source agent. See
[Make an Agent A2A-Compliant](https://docs.mulesoft.com/agent-fabric/services-create-a2a-bridge).

Target

The backend implementation that a gateway proxies traffic to after enforcing policies. Each instance
defines a Target URL that points to the live service or runtime. See
[Create and Manage Instances of Services](https://docs.mulesoft.com/agent-fabric/instances-add).

Token

The unit that LLMs use to measure input and output. Token counts drive usage reports, spend (when
you set [model costs](#model-costs)), and token budgets. **Token Usage** reports show tokens
consumed per model, broken down by business group or application. See
[View Token Usage and Model Proxy Metrics](https://docs.mulesoft.com/agent-fabric/model-proxy-token-reports).

Token usage report

A report that shows the number of tokens consumed per model, by business group or application. For
hourly request, violation, error, and latency metrics, use the API Manager **LLM Summary** page. See
[View Token Usage and Model Proxy Metrics](https://docs.mulesoft.com/agent-fabric/model-proxy-token-reports).

Trigger

The entry point of a broker graph. It references a broker interface with a
`brokers://<brokerName>/<interfaceName>` URI, runs `on_message` when that interface receives a
request, and transitions to the first node. A2A is the only trigger kind. See
[Agent Script Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference).

Unmanaged instance

A lighter-weight instance deployment that doesn’t route traffic through Omni Gateway. The UI calls
it an **Unmanaged Target**: a basic record of an endpoint that you can bring under management later.
Choose unmanaged instances when a full managed path doesn’t match your operating model. See
[Create and Manage Instances of Services](https://docs.mulesoft.com/agent-fabric/instances-add).

View-only policy

A discovered policy that you can view but can’t create or edit, such as one whose template Anypoint
Platform doesn’t recognize, that’s scoped above the instance, or that has conditional rules.
Depending on the provider, you can still remove, enable, or disable it. See
[Apply and Manage Policies](https://docs.mulesoft.com/agent-fabric/policies-apply-manage).
