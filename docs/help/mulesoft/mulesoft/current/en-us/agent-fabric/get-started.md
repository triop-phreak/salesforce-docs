---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 51a6cbc047cf51bf3154f99c5f5a7a536f72d9652d31acf8b4584364a9674fc0
title: Get Started with Agent Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/get-started.md
canonical_url: https://docs.mulesoft.com/agent-fabric/get-started
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a33ee2c8e7c7386c5c8f5813c9eecf985dab75976d09e5281642ad46528f0eeb
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: agent fabric, get started, prerequisites, permissions, access management, omni gateway, mcp server, model proxy, portfolio, registry, workflow
---

# Get Started with Agent Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Sign in to Agent Fabric, confirm you have the permissions your work requires, and learn where to
find catalogs, policies, monitoring, and cost tools. Then choose your first job, such as registering
assets, exposing an API as an MCP server, or applying a policy to live traffic.

## Before You Begin

Complete these checks with your administrator before you rely on Agent Fabric in production.
Requirements vary by entry point and by which jobs you do.

Access and Credentials

- Confirm that you have an Anypoint Platform user account and valid credentials for your
  organization’s entry path.

- Confirm that you can reach Agent Fabric and integrated services, such as Anypoint Platform or a
  connected coding assistant, from the networks and locations you use.

Platform and Product Access

Confirm these platform settings with your administrator:

- Confirm that your organization has the required product access for Agent Fabric and that an
  administrator turned it on for your Anypoint Platform business group or organization. If Agent
  Fabric isn’t available, contact your Anypoint Platform organization administrator or MuleSoft
  account team.

- Confirm that generative AI is turned on for your organization when you use AI-assisted features.
  See
  [Enabling or Disabling Generative AI for Anypoint Platform](https://docs.mulesoft.com/access-management/enabling-generative-ai).

- Confirm that any connected Salesforce orgs are linked. See
  [Connecting a Trusted Salesforce Organization to Anypoint Platform](https://docs.mulesoft.com/access-management/connecting-salesforce-orgs).

- Confirm that required integrations with Anypoint Platform or your development environment work end
  to end.

- If Agent Fabric connects to other services, work with your administrator to configure
  authentication, such as API keys or OAuth tokens.

- Confirm that your administrator approved and configured required external connections, such as
  cloud providers under **Platform** > **Providers**.

Permissions

Confirm that your administrator assigned the permissions for the jobs you do. See
[Agent Fabric Permissions](#permissions).

> [!TIP] These apply to more than one job:
>
> - **Omni Gateway** (managed or self-managed) puts authentication, monitoring, and policy in the
>   request path. It’s required for managed instances, A2A bridges, model proxies, and rogue-agent
>   containment. Model Proxy requires an Omni Gateway running in Connected Mode.
>
> - An identity provider (IdP) that issues JSON Web Tokens (JWTs) is required for model wallets and
>   rogue-agent detection.
>
> - A connected provider scanner is required before you apply policies to, or govern, third-party
>   gateway APIs.

## Access Agent Fabric

Your organization determines how you reach Agent Fabric. Common entry points include these
environments.

- Anypoint Platform

  Look for the enhanced experience banner or shortcut and choose **Go to the new experience**. Your
  administrator can also add a direct link in the main navigation.

- Direct URL

  Your organization can share a standalone URL, such as `omni.mulesoft.com`, that signs you in
  outside other apps. Use the address your administrator or internal documentation provides.

- Coding assistants

  If your organization connects Agent Fabric to a supported assistant, such as Claude Code, follow
  your internal instructions to open Agent Fabric features from that development environment.

- Custom integrations

  Your organization can build access through another tool. Follow the internal access instructions
  for custom integrations.

> [!NOTE] Available access points depend on how your administrators configured the experience’s
> integrations with other platforms.

## Agent Fabric Permissions

Agent Fabric uses Anypoint Platform access management. Your administrator maps jobs to roles and
permissions in Access Management. Exact permission names differ by organization. Use this table with
your internal access guide.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Required Permissions</th><th>Grants the Ability to</th><th>Notes</th></tr></thead><tbody><tr><td><div><div><p>Any of these permissions:</p></div><div><ul><li><p>Exchange: Exchange Viewer</p></li><li><p>Exchange: Exchange Contributor</p></li><li><p>Exchange: Exchange Administrator</p></li></ul></div></div></td><td><p>View services</p></td><td><div><div><p>View services in the portfolio and open the catalog overview in Anypoint Exchange.</p></div></div></td></tr><tr><td><div><div><p>One of these Exchange permissions:</p></div><div><ul><li><p>Exchange: Exchange Contributor</p></li><li><p>Exchange: Exchange Administrator</p></li><li><p>Exchange: Exchange Creator</p></li></ul></div></div></td><td><p>Create services</p></td><td><div><div><p>Register MCP servers, agents, LLMs, or APIs. To create an MCP server, you also need the API Manager: Manage APIs Configuration permission on at least one environment. To create an A2A bridge, you also need the API Manager: Manage APIs Configuration permission on the target environment.</p></div></div></td></tr><tr><td><div><div><p>API Manager: API Creator</p></div></div></td><td><p>Create instances</p></td><td><div><div><p>Create or add instances.</p></div></div></td></tr><tr><td><div><div><p>API Manager: API Creator</p></div></div></td><td><p>Create model proxies</p></td><td><div><div><p>Create model proxies on Omni Gateway.</p></div></div></td></tr><tr><td><div><div><p>One of these Exchange permissions:</p></div><div><ul><li><p>Exchange: Exchange Contributor</p></li><li><p>Exchange: Exchange Administrator</p></li><li><p>Exchange: Exchange Creator</p></li></ul></div></div></td><td><p>Configure semantic routing and semantic caching</p></td><td><div><div><p>Configure the semantic routing service and the semantic caching service for model proxies.</p></div></div></td></tr><tr><td><div><div><p>Any of these permissions:</p></div><div><ul><li><p>API Manager: API Creator</p></li><li><p>API Manager: View APIs Configuration</p></li><li><p>API Manager: Manage APIs Configuration</p></li></ul></div></div></td><td><p>Set model costs</p></td><td><div><div><p>Set input and output token costs for each model so that cost reports show spend in dollars.</p></div></div></td></tr><tr><td><div><div><p>These permissions:</p></div><div><ul><li><p>API Manager: API Creator</p></li><li><p>API Manager: View APIs Configuration</p></li><li><p>API Manager: Manage APIs Configuration</p></li><li><p>API Manager: Manage Policies</p></li></ul></div></div></td><td><p>Manage model wallets</p></td><td><div><div><p>Create and edit model wallets and their budgets. The Manage Policies permission is required to apply, disable, reorder, and edit policies.</p></div></div></td></tr><tr><td><div><div><p>API Manager: View APIs Configuration</p></div></div></td><td><p>View instances</p></td><td><div><div><p>View instances for services and open the <strong>Instances</strong> tab.</p></div></div></td></tr><tr><td><div><div><p>API Manager: Manage APIs Configuration</p></div></div></td><td><p>Edit instances</p></td><td><div><div><p>Edit instances for services.</p></div></div></td></tr><tr><td><div><div><p>Exchange: Exchange Administrator</p></div></div></td><td><p>Create scanners</p></td><td><div><div><p>Create scanners from <strong>Providers</strong> using <strong>Add MCP Server</strong>, <strong>Add Agent</strong>, or <strong>Add API</strong> if your organization enables matching scanner capabilities.</p></div><div><p>To view the <strong>Providers</strong> section, you need these permissions or the required scanner entitlements for API, MCP, or agent scanners.</p></div></div></td></tr><tr><td><div><div><p>Exchange: Exchange Administrator</p></div></div></td><td><p>Set up Akamai risk correlation</p></td><td><div><div><p>Create the Akamai API Security scanner in the target business group to correlate Akamai findings to services already in the portfolio.</p></div><div><p>You also need access to apply the Akamai correlation policy in the environments you scan.</p></div></div></td></tr><tr><td><div><div><p>Any of these permissions:</p></div><div><ul><li><p>Secrets Manager: View Vault Integrations</p></li><li><p>Secrets Manager: Manage Vault Integrations</p></li></ul></div></div></td><td><p>View vaults</p></td><td><div><div><p>List and view external vaults under <strong>Platform</strong> &gt; <strong>Providers</strong>, including sync activity and health checks.</p></div></div></td></tr><tr><td><div><div><p>These permissions:</p></div><div><ul><li><p>Exchange: Exchange Administrator</p></li><li><p>Exchange: Exchange Contributor</p></li><li><p>API Manager: API Creator</p></li><li><p>API Manager: Manage Policies</p></li><li><p>Secrets Manager: View Vault Integrations</p></li><li><p>Secrets Manager: Manage Vault Integrations</p></li></ul></div></div></td><td><p>Manage vaults</p></td><td><div><div><p>Register, edit, delete, test, and sync external vaults under <strong>Platform</strong> &gt; <strong>Providers</strong>.</p></div></div></td></tr><tr><td><div><div><p>Any of these permissions:</p></div><div><ul><li><p>Anypoint Monitoring: Monitoring Viewer</p></li><li><p>Anypoint Monitoring: Monitoring Administrator</p></li></ul></div></div></td><td><p>View monitoring</p></td><td><div><div><p>Open the <strong>Monitoring</strong> tab at the service and instance levels, and view <strong>Monitoring</strong> in the navigation bar.</p></div></div></td></tr><tr><td><div><div><p>API Manager: View Policies</p></div></div></td><td><p>View policies</p></td><td><div><div><p>View and apply policies on instances, and access policies from the <strong>Governance</strong> tab.</p></div></div></td></tr><tr><td><div><div><p>API Manager: Manage Policies</p></div></div></td><td><p>Apply policies</p></td><td><div><div><p>Edit policy configurations and add policies.</p></div><div><p>To apply, enable, disable, or remove policies on a third-party gateway, such as Azure API Management, Google Apigee, or Kong Gateway, the provider’s scanner connection credentials also need the provider’s write scope.</p></div></div></td></tr><tr><td><div><div><p>These permissions:</p></div><div><ul><li><p>API Manager: API Creator</p></li><li><p>API Manager: View APIs Configuration</p></li><li><p>API Manager: Manage APIs Configuration</p></li><li><p>API Manager: View API Alerts</p></li><li><p>API Manager: Manage API Alerts</p></li></ul></div></div></td><td><p>Detect and contain rogue agents</p></td><td><div><div><p>Apply the Rogue Agent Detection and Agent Kill Switch policies to model proxies, and review and quarantine flagged agents.</p></div></div></td></tr><tr><td><div><div><p>These permissions:</p></div><div><ul><li><p>API Manager: Manage Policies</p></li><li><p>API Manager: View APIs Configuration</p></li><li><p>API Manager: View Policies</p></li><li><p>Anypoint Monitoring: Monitoring Viewer</p></li><li><p>Exchange: Exchange Viewer</p></li><li><p>Anypoint Code Builder: Mule Developer Generative AI User (Optional)</p></li></ul></div></div></td><td><p>Use the Cost Management experience</p></td><td><div><div><p>Apply optimization strategies using policies, view policies, view Exchange assets, and query metrics. The Mule Developer Generative AI User permission is required to enable AI features.</p></div></div></td></tr><tr><td><div><div><p>Anypoint Code Builder: Mule Developer Generative AI User</p></div></div></td><td><p>Use AI features in Anypoint Code Builder</p></td><td><div><div><p>Use AI-powered features in Anypoint Code Builder, including MuleSoft Vibes and Diagnostics Agent.</p></div></div></td></tr><tr><td><div><div><p>Any of these permissions:</p></div><div><ul><li><p>API Governance: Governance Administrator</p></li><li><p>API Manager: Manage Policies</p></li></ul></div></div></td><td><p>Create governance strategies</p></td><td><div><div><p>Create governance strategies.</p></div><div><p>To view and create governance strategies, you need the Governance Administrator permission for <strong>Control</strong> types, or the Manage Policies permission for <strong>Automated Policy</strong> types.</p></div></div></td></tr><tr><td><div><div><p>Any of these permissions:</p></div><div><ul><li><p>API Governance: Governance Viewer</p></li><li><p>API Governance: Governance Administrator</p></li></ul></div></div></td><td><p>View governance reports</p></td><td><div><div><p>View governance reports at the service and governance strategy levels.</p></div><div><p>To see the conformance badge and whether rulesets passed or failed, you need the Exchange Viewer permission. To view or export detailed governance reports, including violations, warnings, and rule breakdowns, you need the Governance Viewer permission.</p></div></div></td></tr><tr><td><div><div><p>Any of these permissions:</p></div><div><ul><li><p>API Manager: View API Alerts</p></li><li><p>Runtime Manager: Read Alerts</p></li></ul></div></div></td><td><p>View alerts</p></td><td><div><div><p>View API alerts in API Manager and read alerts in Runtime Manager.</p></div></div></td></tr><tr><td><div><div><p>Any of these permissions:</p></div><div><ul><li><p>API Manager: Manage API Alerts</p></li><li><p>Runtime Manager: Manage Alerts</p></li></ul></div></div></td><td><p>Manage alerts</p></td><td><div><div><p>Manage API alerts in API Manager and alerts in Runtime Manager.</p></div></div></td></tr><tr><td><div><div><p>These permissions:</p></div><div><ul><li><p>Anypoint Monitoring: Monitoring Viewer</p></li><li><p>Exchange: Exchange Viewer</p></li><li><p>API Manager: View APIs Configuration</p></li><li><p>API Manager: View Policies</p></li></ul></div></div></td><td><p>Use Agent Visualizer</p></td><td><div><div><p>View monitoring data for agentic assets (Monitoring Viewer), view agentic assets (Exchange Viewer), view API nodes and relationships (View APIs Configuration), and view policies for assets (View Policies).</p></div></div></td></tr><tr><td><div><div><p>These permissions:</p></div><div><ul><li><p>Runtime Manager: Manage Servers</p></li><li><p>Runtime Manager: Create Applications</p></li><li><p>Runtime Manager: Read Servers</p></li><li><p>Anypoint Code Builder: Anypoint Code Builder Developer</p></li><li><p>Anypoint Code Builder: Mule Developer Generative AI User</p></li><li><p>Design Center: Design Center Developer</p></li><li><p>API Manager: Deploy API Proxies</p></li><li><p>API Manager: Manage Policies</p></li><li><p>Exchange: Exchange Contributor</p></li><li><p>Usage: Usage Viewer</p></li></ul></div></div></td><td><p>Create and deploy agent networks</p></td><td><div><div><p>Define brokers and agent networks in Anypoint Code Builder, publish agent network assets to Exchange, deploy them, and view usage.</p></div><div><p>The Anypoint Code Builder Developer permission applies only to the cloud IDE. To deploy to CloudHub 2.0 or Runtime Fabric, you also need the <a href="https://docs.mulesoft.com/cloudhub-2/ps-assign-permissions">CloudHub 2.0 permissions</a> or the <a href="https://docs.mulesoft.com/runtime-fabric/latest/limitations-self">Runtime Fabric permissions</a>.</p></div></div></td></tr><tr><td><div><div><p>MuleSoft Agent AI User</p></div></div></td><td><p>Use MuleSoft Agent functionality</p></td><td><div><div><p>Access MuleSoft Agent functionality in the enhanced experience.</p></div></div></td></tr></tbody></table>

If you can’t complete an action or a page shows an authorization error, ask your Anypoint Platform
organization administrator for the matching permission or role.

## Find Your Way Around

After you sign in, you land on **Home**. The main navigation has four areas:

<table><colgroup><col> <col></colgroup><thead><tr><th>Area</th><th>Use it to</th></tr></thead><tbody><tr><td><p><strong>Portfolio</strong></p></td><td><p>Find and register services. Portfolio is the registry. Each asset type has its own catalog: <strong>Agents</strong>, <strong>MCP Servers</strong>, <strong>Model Proxies</strong>, <strong>APIs</strong>, <strong>Data</strong>, and <strong>Gateways</strong>. See <a href="https://docs.mulesoft.com/agent-fabric/registry-overview">View Your Portfolio</a>.</p></td></tr><tr><td><p><strong>Governance</strong></p></td><td><p>Work with organization governance strategies, gateway-wide policies, and <strong>Cost Management</strong>.</p></td></tr><tr><td><p><strong>Observability</strong></p></td><td><p>View organization-wide dashboards, reports, and notifications, if your administrator turned on those views for your team.</p></td></tr><tr><td><p><strong>Platform</strong></p></td><td><p>Manage connected providers for scanners and external vaults under <strong>Platform</strong> &gt; <strong>Providers</strong>.</p></td></tr></tbody></table>

The MuleSoft Agent is available on every page. Ask it to help you navigate, search, and manage your
registry in natural language. It suggests next steps based on your current task and performs actions
only after you confirm them. See [Use the MuleSoft Agent](https://docs.mulesoft.com/agent-fabric/ai-assistant-use).

### Work with a Service

Most day-to-day work on a registered service happens on its detail page. In **Portfolio**, open a
service. The tabs you see depend on the catalog. See
[View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details).

- **Instances**

  Create managed instances on Omni Gateway for stronger governance and monitoring, or unmanaged
  instances when you don’t need Omni Gateway in the request path. Available for agents, MCP servers,
  model proxies, and APIs. Gateways and Model Proxies don’t include an **Instances** tab.

- **Policies**

  Apply policies to the service or to one of its instances.

- **Conformance Report**

  Review scores, violations, and warnings. Available for agents, APIs, and MCP servers. For
  gateways, use **Governance**.

- **Monitoring**

  Review live metrics such as latency, error rates, and request volume for managed instances on Omni
  Gateway. Available for agents, APIs, MCP servers, and model proxies.

- **Versions**

  Review configuration history before you change instances or policies.

### Choose a Job

You can’t govern, secure, or control the cost of agents you don’t know about, so start by adding
your agents, MCP servers, and APIs to the registry. After that, the jobs are independent. Choose the
one that matches your next goal, in any order.

- Catalog agents, MCP servers, and APIs so teams can find and reuse them:
  [Add Services to Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-add-to-portfolio),
  [Register Services Manually](https://docs.mulesoft.com/agent-fabric/services-register-manually), and
  [Enable Automated Service Discovery](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers)

- Expose existing APIs as MCP servers so agents can call them as tools:
  [Create MCP Servers with MCP Bridge](https://docs.mulesoft.com/agent-fabric/services-create-mcp-server)

- Present non-A2A agents as A2A-compliant so Agent Fabric can orchestrate them:
  [Make an Agent A2A-Compliant](https://docs.mulesoft.com/agent-fabric/services-create-a2a-bridge)

- Coordinate work across specialized agents when one agent isn’t enough:
  [Get Started with Agent Networks](https://docs.mulesoft.com/agent-network/latest/agent-network-get-started)

- Enforce the same policies on live traffic through Omni Gateway:
  [Create and Manage Instances of Services](https://docs.mulesoft.com/agent-fabric/instances-add),
  [Apply and Manage Policies](https://docs.mulesoft.com/agent-fabric/policies-apply-manage), and
  [Work with Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-work-with-strategies)

- See LLM spend, cap it, and reduce token use:
  [Create Model Proxies](https://docs.mulesoft.com/agent-fabric/model-proxy-create-model-proxy),
  [Set Model Costs for Spend Tracking](https://docs.mulesoft.com/agent-fabric/models-costs-manage),
  [Cap Spend for Callers of Model Proxies](https://docs.mulesoft.com/agent-fabric/model-wallets-manage), and
  [Manage Costs and Token Usage](https://docs.mulesoft.com/agent-fabric/costs-manage)

- Detect and contain rogue agents:
  [Detect and Contain Rogue Agents](https://docs.mulesoft.com/agent-fabric/rogue-agents-detect-and-contain)

- Keep credentials in an external vault: [Use Credentials Stored in External Vaults](https://docs.mulesoft.com/agent-fabric/vaults-manage)

- Correlate Akamai risk to services you already discovered:
  [Correlate Risk Using Akamai API Security](https://docs.mulesoft.com/agent-fabric/akamai-risk-correlation)

- Monitor latency, errors, and volume: [Monitor Services in Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-monitor) and
  [Configure Notifications for Alerts](https://docs.mulesoft.com/agent-fabric/alerts-configure-notifications)

## See Also

- [Agent Fabric Overview](https://docs.mulesoft.com/agent-fabric/)

- [Agent Fabric Use Cases](https://docs.mulesoft.com/agent-fabric/use-cases)

- [Learn About Agent Fabric](https://docs.mulesoft.com/agent-fabric/learning-map-agent-fabric)

- [Connecting a Trusted Salesforce Organization to Anypoint Platform](https://docs.mulesoft.com/access-management/connecting-salesforce-orgs)

- [Enabling or Disabling Generative AI for Anypoint Platform](https://docs.mulesoft.com/access-management/enabling-generative-ai)
