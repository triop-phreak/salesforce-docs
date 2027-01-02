---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9eb8ea267cfe880cd1f57fd544d30ed81a4eed03964e5bcafe5bd8eaa7d29c50
title: Agent Fabric Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/agent-fabric/agent-fabric-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/agent-fabric/agent-fabric-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5161a05a509f3d5e514527a3aff7b7fc6c69bb13b4b6c672193ac03349752fbc
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Agent Fabric Release Notes

Agent Fabric is the AI control plane for AI agents, Model Context Protocol (MCP) servers, and APIs built across platforms. You can see all of your services, let agents take action in your existing tech stack, enforce open policies at runtime, and track and optimize the cost of your AI investments.

## [](#december-4-2026)December 4, 2026

### [](#whats-new)What’s New

#### [](#general)General

- MCP Playground is now generally available.
    
    For more information, see [Explore MCP Server Tools in the MCP Playground](https://docs.mulesoft.com/agent-fabric/playground-mcp).

#### [](#agent-operations)Agent Operations

- You can now use Anthropic and Amazon Bedrock Anthropic models in agent networks. Add an LLM connection for each provider in the agent network YAML file, and set `kind` to `Anthropic` or `BedrockAnthropic` in the Agent Script (`.agent`) file. Supported models are Claude 4.7 or newer.
    
    For more information, see [Large Language Models](https://docs.mulesoft.com/agent-network/latest/agent-network-overview#llm-support), [Agent Network YAML Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference), and [LLM Configuration: Anthropic and Bedrock Anthropic](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference#llm-configuration-anthropic-and-bedrock-anthropic).
- You can now use the handoff node in Agent Script (`.agent`) files to call a downstream A2A agent without an LLM and pass the agent’s complete response to later nodes. When the downstream agent requests input or authorization, the handoff node pauses the graph, relays the agent’s message to the client unchanged, and resumes the same downstream task when the client replies.
    
    For more information, see [Handoff Node](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference#handoff-node).
- This release includes new tools and updates to the MuleSoft Platform MCP Server, including new tools to manage scanners and search MuleSoft documentation and known issues.
    
    For more information, see [MuleSoft MCP Server Release Notes](https://docs.mulesoft.com/mulesoft-mcp-server/mulesoft-mcp-server-release-notes).
- When you create an MCP server in MCP Bridge from an OAS 3.1 or 3.2 API, operations defined in `additionalOperations` now appear disabled with an explanation, and you can’t publish them as MCP tools. Supported methods, including `QUERY`, aren’t affected.
- MCP Bridge supports up to 50 tools for each MCP server and a spec size of up to 1 MB, including the input and output schemas of the tools.
    
    For more information, see [Create MCP Servers with MCP Bridge](https://docs.mulesoft.com/agent-fabric/services-create-mcp-server).

#### [](#agent-registry)Agent Registry

- You can now add a scanner for Informatica Cloud Data Governance and Catalog (CDGC) to discover data assets in your organization alongside your agents, MCP servers, and APIs. For more information see [Informatica Cloud Data Governance and Catalog (CDGC) Scanner](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers#informatica-cdgc-scanner).
- You can now browse the data assets that your Informatica CDGC scanner discovers in the new Data catalog. A data asset is a catalog source, such as a database, and its metadata, imported from Informatica CDGC. The metadata includes the source’s databases, schemas, and tables, and the descriptions, sensitivity levels, and business glossary terms that CDGC applies to them. For more information see [View Data Assets in the Data Catalog](https://docs.mulesoft.com/agent-fabric/data-assets-view).
- The business group switcher now includes search and shows child business groups nested under their parent business group, so you can find a business group faster in organizations with many business groups.

#### [](#ai-cost-control)AI Cost Control

- The **Optimizations** tab now compares the selected timeframe with the previous period of the same length in the summary metrics at the top of the page and in the **Spend** column.
    
    For more information, see [Optimizations Tab](https://docs.mulesoft.com/agent-fabric/costs-manage#optimizations-tab).
- The **Model Proxies**, **Agents**, and **MCP Servers** tabs on the **Optimizations** tab now show the number of instances in each tab, for example **Agents (2)**.
- The **Agents** view of the **Optimizations** tab now shows an alert with a link to cost configuration when costs aren’t configured in dollars, so you know why some agents show no spend.

#### [](#ai-security-and-governance)AI Security and Governance

- You can now check automated policies for compatible implementation updates and apply them without recreating the policy configuration. Select **Check for implementation updates** from the **Actions** menu of an automated policy or from its row menu in the **Policies** list to see the available implementations, including their version, runtime compatibility, and release notes.
    
    For more information, see [Manage Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-manage-strategies).
- When you create an automated policy that conflicts with policies applied at the API level, a confirmation dialog now lists the conflicting instances. To override the API-level policies, select the acknowledgment checkbox and confirm. If you cancel, your draft is kept.
- Model proxy detail pages now load faster.
- The **Open flow** label now reads **Open Policies**.
- Third-party libraries are upgraded to address reported security vulnerabilities.

### Fixed Issues

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>In the governance strategy creation wizard, an error message, such as an error about a policy that has no implementation for the selected runtime, now clears when you go back and select a different policy.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22564328</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Configuration</strong> tab of an automated policy strategy now shows the policy name and description, instead of the strategy name and a generic description.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22571739</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Enable</strong> action for a disabled automated policy now shows an enable icon instead of a disable icon.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22608724</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The details of an applied outbound policy now show a readable route name instead of a route ID.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23153776</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you configure a policy from an instance’s details, such as the Payload Optimization policy, the version selector now lists all policy versions instead of only the current version.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23297032</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MCP servers <strong>Potential Savings</strong> metric on the Cost Management dashboard now shows a loading indicator instead of <code>0</code> while data loads.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23932144</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Action buttons on the <strong>Optimizations</strong> tab, such as <strong>View optimizations</strong>, no longer overflow the content area when the browser window is narrow.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23951158</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you apply the Smart Response Trimming policy to a model proxy that uses the model from the request and has no model route, the model list now shows the models available for the proxy’s provider, so you can select a model and test the credentials.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23955749</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Optimizations</strong> tab now shows space between the optimization badges and the <strong>View optimizations</strong> button.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23970729</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Apply Policy</strong> dialog for semantic caching now shows its title, steps, and label field, preselects the latest semantic caching configuration with a <strong>Latest</strong> badge, and asks you to confirm before you close it.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23998920</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The latency note in the applied optimizations section now appears as a tooltip, and the section title now reads <strong>Applied Cost Management Optimizations</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24001472</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Containing a rogue agent with the agent kill switch now blocks the agent when its identity isn’t an API instance ID, instead of failing with a <code>500</code> error and leaving the agent unblocked.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24145472</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Policies</strong> tab of an MCP server created in MCP Bridge now shows the four required policies that MCP Bridge applies automatically: MCP Support, MCP Schema Validation, MCP Response Sanitization, and MCP Transcoding Router.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24213899</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you create an MCP server in MCP Bridge from an API spec that references a path parameter whose component key differs in case from the parameter name, the tool schema no longer contains duplicate parameters, so you can save the MCP server.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24448270</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP servers created in MCP Bridge now send the parameter names declared in the API spec to the upstream API, instead of the keys of the reusable parameters in the spec’s <code>components</code> section.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24467277</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you edit an MCP server to remove a SaaS system and redeploy it, the upstream for that SaaS system is now removed from the API instance.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24534614</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The API type options for governance controls now match the API types that controls support.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24616190</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fields in the governance strategy creation wizard, such as tags and categories, now show a loading state until their options load.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24616198</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Targets</strong> column in the governance strategy list and in strategy details now shows the strategy’s targets.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24616199</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Canceling a governance strategy edit now returns you to the strategy details instead of the strategy list.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24616204</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP servers created in MCP Bridge from SaaS systems now show their source details and tools, and saving the MCP server in the edit wizard no longer removes the SaaS system’s upstream.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24701517</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Tools</strong> card on the <strong>Overview</strong> tab of an MCP server created in MCP Bridge now goes straight from loading to the <strong>Tools &amp; Sources</strong> view and always shows the sources, instead of changing content while the page loads.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24725965</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Applying a policy to an external gateway instance no longer fails when the scanner that discovered the instance is in a business group instead of the root organization.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24799672</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now create a governance strategy that has the same tags and ruleset as an existing strategy when you select a different customization.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24800971</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you edit a strategy in Anypoint API Governance that you created in the enhanced MuleSoft experience, the edit form now shows the strategy’s asset type.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24800972</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you edit a governance strategy created in Anypoint API Governance, ruleset cards in the <strong>Review</strong> step now show the ruleset origin, such as <strong>Provided by MuleSoft</strong> or <strong>Custom</strong>, instead of an empty badge.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24800973</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The strategy name in the breadcrumb of the governance strategy edit wizard now links to the strategy details instead of a broken page.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24800974</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Selecting <strong>Apply This Policy</strong> for an agent on the <strong>Optimizations</strong> tab no longer fails with a "Something went wrong loading this view" error when you open Cost Management directly from a link or bookmark.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24928802</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#november-16-2026)November 16, 2026

### [](#whats-new-2)What’s New

#### [](#agent-operations-2)Agent Operations

- You can now deploy agent networks (version 2.0 only) on Hyperforce.
- You can now use the agent network YAML file to configure a TLS context for an agent broker and connection proxy-to-upstream connections to use mutual TLS (mTLS). For more information, see [Agent Network YAML Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference).

## [](#november-9-2026)November 9, 2026

### [](#whats-new-3)What’s New

#### [](#agent-operations-3)Agent Operations

- MCP Bridge now supports APIs defined with OpenAPI Specification (OAS) 3.1 and 3.2, including `QUERY` operations, which you can select, edit, and publish as MCP tools.
- You can now turn structured content on or off for each tool in MCP Bridge by using the **Enable structured content** option when you edit the tool. Tool details now show the input and output schema for each tool.
- When you create or edit an MCP server in MCP Bridge, it now applies the latest available version of each MCP policy.
- MCP Bridge now publishes MCP server assets to Exchange as stable versions, instead of development versions. Each time you edit an MCP server, MCP Bridge publishes a new patch version of the asset instead of overwriting the existing version.
- MCP Bridge now uses the API name as the default tool name prefix for federated APIs, instead of the API instance name. You can edit the prefix at the API level to apply it to all tools.

#### [](#agent-registry-2)Agent Registry

- You can now use global search to find assets across your organization’s private assets and public MuleSoft assets from one search box. Global search:
    
    - Groups results by asset type and orders them by relevance within each group.
    - Shows up to four results for each asset type.
    - Lists private assets before public assets.
        
        Global search doesn’t include every service type. For example, gateways don’t appear in global search results.

- List and table filters now persist when you reload the page or use browser navigation, and they’re included when you share a link.

#### [](#ai-cost-control-2)AI Cost Control

- The **Optimizations** tab for MCP servers now shows an alert with a link to cost configuration when costs aren’t configured in dollars, so you know why some values appear in tokens.
- The timeframe selector on the **Optimizations** tab now includes a 6-hour option.

#### [](#ai-security-and-governance-2)AI Security and Governance

- You can now apply open policies to AWS API Gateway instances from the Policy Library, together with Omni Gateway, Apigee, Azure API Management, and Kong instances. Supported policies on AWS are IP Allowlist, CORS, and header injection. Your AWS scanner connection needs write access to API Gateway.
    
    For more information, see [Open Policies](https://docs.mulesoft.com/agent-fabric/policies-open) and [Provider Support and Limitations for Policies](https://docs.mulesoft.com/agent-fabric/policies-provider-reference#aws-specific-behavior).
- The **Scope** step of the governance strategy **Create Policy** wizard now includes a **Show selected items** toggle, so you can review only the APIs and instances you selected without changing your selection.
- The **Apply Policy** configuration page now shows the name of the page you came from in the back link.

### Fixed Issues

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Top optimization opportunities</strong> section on the Cost Management dashboard now has a consistent gray background and balanced card spacing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23932145, W-23932146</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Policy cards on the <strong>Optimizations</strong> tab now show the <strong>Active on proxy</strong> badge when the policy is already active on another proxy that uses the same target.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23971359</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Charts in Cost Management detail views now end at the current time after you change the time range.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23978214</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP tool names for federated APIs no longer exceed the 64-character limit because of long API instance prefixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23984300</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Users who don’t have the required permissions now see a clear permission message on the Cost Management page instead of a message that lists API details.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23991157</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Charts on the <strong>Optimizations</strong> tab now reflect the selected timeframe.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24009927</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Model proxy optimization cards now show an accurate layout and an <strong>Edit</strong> button after you apply a policy, and no longer show the <strong>Active on proxy</strong> badge, which applies only to agents.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24010015</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Budgets in organizations with many environments no longer show zero spend and an on-track status because of incomplete usage data.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24084492</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Model Proxies</strong> view on the <strong>Optimizations</strong> tab now shows <code>0</code> instead of a dash (<code>-</code>) when token savings are zero.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24100316</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Creating an instance from an agent that isn’t A2A-compliant now shows a clear error message.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24276589</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Saving the Find Model Wallet policy on a model proxy no longer fails with a <code>400</code> error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24301930</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When the selected instance has no consumer endpoint, API Playground now disables <strong>Send</strong> and displays an explanatory message instead of returning a <code>404</code> error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24332457</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>New MCP servers now use the latest version of the MCP Support policy, so token usage appears in Cost Management.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24347166</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Agents</strong> table on the <strong>Optimizations</strong> tab now shows every model proxy that an agent sends traffic through, instead of only one.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24354046</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Rogue Agent Detection policy now handles model responses that include extended thinking content.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24363974</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Policy configuration forms now populate the default values defined in the policy schema.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24445959</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Screen readers now announce required form fields.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24446889</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Governance strategies that use recommended rulesets no longer show duplicate rulesets.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24456137</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Playground and MCP Playground now disable inactive instances, such as instances on a stopped gateway, and display an explanatory tooltip.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24456867</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Playground now sends date-time query parameters with seconds and a time zone offset, so backends that validate RFC 3339 date-time values no longer reject the request.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24470836</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP Playground no longer sends unfilled optional tool arguments as default values, such as <code>0</code>, an empty string, an empty array, or <code>false</code>, which caused MCP servers to reject the request.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24474355</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When the instance endpoint points to <code>localhost</code>, API Playground and MCP Playground now disable <strong>Send</strong> and <strong>Execute</strong> and display an explanatory tooltip instead of returning a <code>403</code> error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24474394</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Trusted MCP server and agent detail pages now show the correct elapsed time instead of <strong>Just now</strong> during the first hour after creation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24515271</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Asset detail pages now show external instances from all API versions, instead of only the latest version.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24545874</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Allow Origins</strong> field in the CORS policy form no longer moves when you enable <strong>Allow Credentials</strong>, and the form now explains that you can’t use a wildcard origin (<code>*</code>) with credentials.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24554898</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The A2A PII Detector policy now shows its correct name on agent instances instead of <strong>A Two A Pii Detector</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24582869</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Creating automated policies for agentic protocols now shows only the API types that apply to the protocol.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24582871</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Budgets</strong> dashboard no longer shows an error in the default view when your API Manager permissions are scoped to specific environments.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24583023</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Service names in the <strong>Governed Services</strong> list of an automated policy now link to the service’s <strong>Instances</strong> tab, including services with a <strong>Pending</strong> status.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24595250</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The JWT Validation policy in governance strategies now shows the <strong>JWT Key</strong>, JWKS, and <strong>Client ID Expression</strong> fields.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24638905</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When a request to an API or MCP server fails in API Playground, the playground now shows the HTTP status, the step that failed, and the error details returned by the server, instead of generic messages such as <strong>Session terminated</strong> or <strong>Could not connect to the MCP server</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24686610</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP server permission checks now evaluate role assignments correctly in organizations that have business groups.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24686701</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Outbound policies on the <strong>Policies</strong> tab now show their Exchange display name, such as <strong>MCP Transcoding</strong>, instead of a name generated from the asset ID.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24713924</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Code snippets in API Playground no longer include query parameters with empty values, so they now match the request that API Playground sends when you select <strong>Send</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24749865</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#november-4-2026)November 4, 2026

This release contains agent network bug fixes.

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Agent networks no longer stop responding when an echo node that sends the <code>TASK_STATE_WORKING</code> status comes before a subagent that asks the user for more information. The task now moves to <code>TASK_STATE_INPUT_REQUIRED</code> and resumes when the user replies.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24745992</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Executor nodes that call an A2A agent that returns a task now keep the full A2A task structure, including the task state, so later nodes can read the task state and use the agent’s output as returned.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24550529</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-27-2026)October 27, 2026

### [](#whats-new-4)What’s New

#### [](#agent-operations-4)Agent Operations

- You can now configure parallel tool execution for agent networks in Agent Script (.agent) files. Enable `parallel_tool_execution` to run independent tool calls planned by a subagent or orchestrator concurrently, which can reduce response time. Set a default in the config block or override the setting for an individual node in its reasoning block. You can also use a runtime expression for a node-level setting.
    
    For more information, see [Parallel Tool Execution](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference#parallel-tool-execution).

## [](#october-22-2026)October 22, 2026

### [](#whats-new-5)What’s New

#### [](#agent-operations-5)Agent Operations

- You can now create an A2A bridge for Microsoft Copilot Studio agents to make a non-A2A agent A2A-compliant so that Agent Fabric can discover, govern, and orchestrate it alongside native A2A agents.
    
    For more information, see [Make an Agent A2A-Compliant](https://docs.mulesoft.com/agent-fabric/services-create-a2a-bridge).
- When you apply an Amazon API Gateway policy from agentic tools through the Platform MCP server, you can now scope it to a path, an HTTP method, or an operation, which combines a path and a method. The agent shows the scopes that the policy supports and asks which scope and target you want. The policy details it returns now include the scope each policy applies to.
- MuleSoft Agent now returns catalog and governance assets from child business groups for users in the root business group.
- MuleSoft Agent in Slack and Microsoft Teams now takes fewer steps to answer, so responses arrive faster. In Microsoft Teams, answers now appear as they’re generated instead of all at once.
- MuleSoft Agent in Slack and Microsoft Teams now supports GraphQL and the additional tools available in the embedded MuleSoft Agent.

#### [](#ai-security-and-governance-3)AI Security and Governance

- You can now monitor traffic through Omni Gateway by applying the Akamai API Security (Omni Gateway) policy to your API instances. This traffic includes:
    
    - Internal traffic between services (east-west traffic).
    - External traffic to endpoints you can’t register at the Akamai edge, such as MuleSoft-managed CloudHub endpoints.
        
        For more information, see [Monitor Traffic Through Omni Gateway](https://docs.mulesoft.com/agent-fabric/akamai-risk-correlation#monitor-traffic-through-omni-gateway).
- The **Review** step of the governance strategy **Create Policy** wizard now tells you when a policy supports more granular scopes, which you can select in the instance-level policy experience.
- Third-party libraries are upgraded to address reported security vulnerabilities.

### Fixed Issues

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Agent detail pages no longer show <strong>Unknown</strong> in the <strong>Updated</strong> field.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23016618</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The advanced options for policies that you apply to agents and MCP servers no longer include the option to apply the policy conditionally by HTTP method.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23267358</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Agent now returns catalog and governance assets from child business groups for users in the root business group.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23926623</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>See Benchmark</strong> view on the <strong>Optimizations</strong> tab now shows an indicator for additional models.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23953679</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Users who don’t have access to Cost Management now see a permission message instead of a "No LLM proxies found for the selected filters" message.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23983310</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optimization cards now show the <strong>See Benchmark</strong> link and the <strong>Why this policy</strong> section, and show potential savings in dollars per month instead of tokens.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23998776</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Searching model proxies on the <strong>Optimizations</strong> tab now matches instance IDs in addition to names.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24010016</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The submit button on policy forms in the Platform MCP server now reads <strong>Apply policy</strong> instead of <strong>Request policy creation</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24027218</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Agent in Slack and Microsoft Teams now tells you when it can’t find data instead of showing an empty card.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24105572</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A2A policies now appear in the policy catalog for A2A v1.0 agent instances, so you can apply policies such as A2A Token Based Rate Limit.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24119017</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MuleSoft Agent welcome message in Microsoft Teams no longer appears twice when you add the agent to a channel or direct message.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24135116</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The error message that appears when a user who isn’t an Anypoint Platform administrator grants access permissions is now clearer.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24159946</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Assets discovered by scanners no longer appear as managed instances with options to apply policies or as deployed to the Production environment.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24276575</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Security</strong> tab now shows data from all environments instead of only the default environment.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24366135</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Third-party libraries are updated to resolve reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24505378</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-21-2026)October 21, 2026

### [](#whats-new-6)What’s New

#### [](#agent-operations-6)Agent Operations

- You can now deploy your agent network locally and test each broker through an Agent-to-Agent (A2A) chat interface directly from Anypoint Code Builder. Use local deployments to iterate on your agent network without publishing or deploying it.
    
    For more information, see [Deploy and Test Agent Networks Locally](https://docs.mulesoft.com/agent-network/latest/agent-network-local-deploy-and-test).
- You can now configure OAuth 2.0 client credentials authentication for LLMs in agent networks. For more information, see [Agent Network YAML Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference).
- You can now reuse existing MCP assets from Exchange that use SSE transport.
- Agent networks now support Agent Script dialect version 1.4.
- You can now configure authentication for agent cards that use dual egress upstreams. For more information, see [Agent Network YAML Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference).
- This release fixes an issue in which deployments failed when an agent network reused an existing asset from Exchange.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Declared variables are now validated when you build an agent network.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24455489</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Deployments now preserve the proxy-aware Axios agent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24195003</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Builds now fail with error code <code>1035</code> when a broker has <code>pushNotifications</code> enabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23930153</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Metadata for version 1.0 agent networks now includes an applications entry.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24235374</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Agent network builds now detect variable name collisions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24335536</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-14-2026)October 14, 2026

### [](#whats-new-7)What’s New

#### [](#agent-operations-7)Agent Operations

- The Platform MCP server now includes tools to apply open policies and to apply and edit native policies from agentic tools, such as Claude and Cursor. A new skill guides agents through applying an open policy.
- You can now send governance conformance alerts to Slack and Microsoft Teams channels. Add a Slack or Microsoft Teams recipient on the **Notifications** page of a governance profile. Email notifications continue when you add a recipient.
    
    For more information, see [Send Conformance Alerts to Slack or Microsoft Teams](https://docs.mulesoft.com/api-governance/configure-notifications#send-slack-teams-alerts).
- MuleSoft Agent in Microsoft Teams now shows the same loading, authentication, and error messages as in Slack, and suggests follow-up actions after each answer.
- MuleSoft Agent now responds faster in Slack and Microsoft Teams.
- The MuleSoft bot is now added to a Microsoft Teams channel automatically when you select the channel, and the bot name now includes the region, such as **MuleSoft (EU)**.

#### [](#agent-registry-3)Agent Registry

- You can now create a ServiceNow AI agent scanner to discover agents from ServiceNow.
- You can now create a Kong Gateway scanner to discover MCP servers from Kong Gateway.
- You can now use OAuth 2.0 Authorization Code for Google Vertex AI scanners to create, authorize, and test the provider connection before you continue scanner setup.
    
    For more information, see [Scanner OAuth Authorization](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers#scanner-oauth-authorization).
- You can now register remote MCP servers that require browser-based OAuth 2.1 Authorization Code with PKCE authentication.
- Dropdowns now support type-ahead search, so you can quickly find items in long lists, such as AWS regions.
- The welcome dialog now reflects the Agent Fabric brand.

#### [](#ai-cost-control-3)AI Cost Control

- Azure OpenAI no longer appears as a provider option when you create a semantic service, because it isn’t supported.

#### [](#ai-security-and-governance-4)AI Security and Governance

- You can now apply open policies at the path, operation, or HTTP method level for providers that require a finer scope than the API instance, such as Amazon API Gateway. When an open policy maps to more than one native policy, the **Review** step tells you, and the policy list shows the path or operation that each policy applies to.
- You can now publish a custom LLM provider to Anypoint Exchange as an `llm-metadata.json` classifier asset and select it as the provider for a model proxy route.
    
    For more information, see [Publishing Custom LLM Providers to Anypoint Exchange](https://docs.mulesoft.com/agent-fabric/model-proxy-publish-custom-llm-metadata).
- You can now customize a ruleset in a governance profile by setting a rule’s severity to **violation**, **warning**, or **info**. Customized rulesets still get updates from the ruleset author. You can’t edit a profile that has customizations in the original Governance console.
    
    For more information, see [Applying Rulesets to Identified APIs](https://docs.mulesoft.com/api-governance/create-profiles#customize-rule-severity).
- You can now add Anypoint custom and out-of-the-box rulesets next to embedded rulesets in the same governance strategy. The **Create Policy** wizard doesn’t list every Anypoint ruleset yet.
    
    For more information, see [Configure Controls or Policies](https://docs.mulesoft.com/agent-fabric/governance-create-strategy#configure-controls-or-policies).
- Policy configuration forms now support conditional fields and mutually exclusive configuration options, such as the signing key length in JWT Validation and the JWKS source in Apigee Verify JWT.
- The **Configure Policy** step of the governance strategy **Create Policy** wizard now shows the providers that support the selected open policy.
- Policy validation errors now appear in Spanish when the UI language is Spanish.
- The **Session Token** field is now available for Amazon Bedrock routes in dynamic mode, so callers that use short-lived AWS credentials can route requests through a model proxy.
- Instance detail, gateway, and policy template pages load faster.
- Universal policies are renamed to open policies, and the **Omni & MuleSoft** badge for advanced policies is renamed to **Omni & Mule Gateway**.
- The **Policies** tab and activity log no longer appear for MCP server and agent instances that are managed by third-party gateways, such as Azure API Management or Amazon API Gateway, because applying policies isn’t supported for these providers. Previously, the tab showed an **Apply Policy** button that returned an error.

### Fixed Issues

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Public MuleSoft catalog assets no longer show a <strong>Not Validated</strong> conformance badge.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22108561</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>create_omni_gateway</code> MCP tool now marks <code>runtimeVersion</code> as required, so requests no longer fail with a 400 error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22624722</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Gateways</strong> page no longer lists a self-managed gateway that doesn’t exist in Anypoint Platform.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22732162</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>view_api_instance_policies</code> MCP app now shows the name of the API instance whose policies it displays.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22831480</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Filters on portfolio pages now narrow results consistently.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22848133</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Governance strategies created with the <code>prepare_automated_policy_creation</code> MCP tool now appear in your organization’s governance strategies list.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22854736</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Agent detail pages no longer show an unknown environment.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23017333</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>list_governance_strategies</code> MCP tool now labels controls as controls instead of guardrails.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23059789</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Agent in Slack and Microsoft Teams now sends each response as one message instead of several messages.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23553477</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Creating a Trusted MCP server through MuleSoft Agent in Slack no longer fails at gateway selection.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23640564</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Installing the Slack app now succeeds for organizations that have an orphaned Slack connection.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23756773</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Custom asset icons now appear in the portfolio catalog, not only on the asset detail page.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23815011</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Adding or removing a model proxy route no longer resets the client identifier configuration in the LLM Proxy Core policy, so token tracking continues to work.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23824232, W-24138884</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Amount Saved</strong> card on the agent dashboard now includes only request compression savings.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23943885</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Saved</strong> column on the <strong>MCP Servers</strong> tab of the <strong>Optimizations</strong> page now shows a trend indicator.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23954561</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The applied policy count for Payload Optimization now updates after you apply a subpolicy.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23955262</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>MCP Servers</strong> tab on the <strong>Optimizations</strong> page now paginates results when there are more than 10 MCP servers.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23955499</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API instance names on Cost Management opportunity cards now appear as links.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23974322</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Bulk update failure messages for alerts are now shorter.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23980698</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Selecting the MuleSoft logo in the navigation sidebar now opens the home page.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23997715</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP clients no longer need the <code>full</code> OAuth scope to connect to the MCP server.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24006913</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now use the keyboard to navigate table rows.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24015335</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A provisioning failure banner no longer appears for a Trusted MCP server that provisioned successfully after a retry.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24046223</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Editing a disabled open policy on a MuleSoft API instance now shows the saved configuration instead of empty fields.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24079553</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The consumer endpoint of a model proxy is now always editable, and the port is editable on self-managed gateways and limited to 8081 or 8082 on managed gateways.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24087973</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The model proxy configuration summary now shows the environment name instead of the environment type, and shows the input format.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24104747</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Users who aren’t organization administrators can now select a model when configuring a model proxy fallback route.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24117065</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Saving a model wallet that contains an Amazon Bedrock budget no longer fails with a "model isn’t recognized" error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24119805</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The cost and tokens toggle on the <strong>Optimizations</strong> tab now works without first using it on the <strong>Budgets</strong> tab.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24149250</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP Bridge now recognizes roles that are assigned through teams when checking permissions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24156034</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Performance</strong> page now loads available data when an optional query fails, instead of failing to load entirely.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24178872</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Users who have the documented API Manager permissions can now create a model proxy without the Organization Administrator role.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24194029</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Policy configuration fields that accept multiple values no longer split values that contain commas, such as Cedar rules in Attribute-Based Access Control.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24198588</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Creating an automated policy for A2A v1 agents no longer fails with an "Invalid endpoint types" error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24198627</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Agent responses in Microsoft Teams no longer refer to Slack.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24215212</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Model names now appear when users who have the documented permissions create model wallet budgets or configure model-based routing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24247083</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Model detail pages now list model wallets from all environments instead of only the default environment.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24254296</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Numeric policy fields with fractional steps now show rounded values, such as 0.84, instead of values such as 0.8099999999999999.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24255976</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Selecting <strong>View Optimization</strong> in the opportunities carousel now updates the page URL.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24269008</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Logging in after a session times out no longer fails with an "Invalid OAuth state" error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24276489</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now edit AWS Signature Injection policies without field errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24276857</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Selecting a model wallet on the <strong>Budgets</strong> tab now opens the wallet in its own environment.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24280601</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Request model override</strong> field is now optional for model-based and semantic routing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24313182</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>An IP address validation error no longer remains after you replace an invalid IP address with a valid one in policy configuration.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24359644</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Editing a policy on a model proxy route now opens the configuration for that route when more than one route has the same policy.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24360920</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Model proxies that use the Gemini format now handle streaming responses correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24363980</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Model proxy descriptions are now limited to 256 characters to match Exchange, so creating a model proxy with a longer description no longer fails.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24377785</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>New model proxy routes no longer show NVIDIA as the provider when you haven’t selected one.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24387103</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Model proxies with OpenAI and Mistral routes now save without a duplicated routing headers error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24387105</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Semantic routing is no longer available for model proxies that use the Anthropic or Gemini input format, because it isn’t supported for these formats.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24392230</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Creating a model proxy with an Amazon Bedrock OpenAI route no longer fails with a 400 error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24424271</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Selecting a self-managed Omni Gateway when editing a model proxy no longer shows an endpoint retrieval error that blocks saving.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24440299</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#september-28-2026)September 28, 2026

### Fixed Issues

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Agent responses are no longer truncated mid-sentence.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22511562</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Third-party libraries are updated to resolve reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23323287</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Updated</strong> field on service and instance detail pages now uses the canonical Platform API timestamps instead of deployment or audit fallbacks.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23817531</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The enhanced experience now loads after you select <strong>Go to enhanced experience</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23909031</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MuleSoft Agent now returns a response instead of failing to reply.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23926482</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The agent chat no longer renders a blank turn when the LLM gateway returns a 5xx error mid-answer.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23942921</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MuleSoft Agent now calls the correct backend tool.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23973420</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Optimizations</strong> column now shows the correct number of applied optimizations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24010562</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Applying a policy through the Platform MCP server now succeeds instead of failing with a "policy apply failed (unknown)" error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24027214</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Payload compression savings now appear in Cost Management even when JWT client ID validation is skipped, so the <strong>Amount Saved</strong> and ROI dashboards no longer report zero savings.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24028032</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Playground now applies manually configured authentication, including API Key, Bearer, Basic, and OAuth 2.0, to outgoing requests when the API spec doesn’t declare a security scheme.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24061141</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Agents</strong> modal chart now loads data instead of appearing empty.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24091631</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Token Usage &amp; Response Time</strong> chart now shows estimated usage without optimization separately from tokens used, so savings are visible.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24100260</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management entitlement gating is now consistent with the Model Proxy backend fallback, so entitled customers are no longer blocked.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24128912</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Total Managed Spend</strong>, <strong>Total Spend on Agents</strong>, and <strong>Potential Savings</strong> values on the <strong>Optimization</strong> page now roll up correctly into the millions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24149371</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Policy descriptions for the Tool Mapping, MCP Tools Progressive Disclosure, and Request Compression policies no longer contain typos and grammar errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24160887</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Cost Management</strong> tab on an agent’s detail page now shows the correct optimization policy count and format.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24161316</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Policy Violation Count</strong> graph on the <strong>Performance</strong> tab now displays data.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24216820</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Drill-downs on the <strong>Performance</strong> page now return data even when the environment filter isn’t selected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24250463</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#september-7-2026)September 7, 2026

### Fixed Issues

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Installing the Slack app now succeeds when a previous session wasn’t cleared, instead of failing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23754100</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Policy templates no longer return a proxy error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23836725</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Cost Management tab no longer renders blank.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24007593</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The policy-count column label is now consistent across the agent, model proxy, and MCP server dashboards.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24021273</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Applying agent optimization policies from the <strong>Optimizations</strong> tab in Ask MuleSoft no longer fails silently.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24026346</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Applying the MCP Tools Progressive Disclosure optimization policy in Ask MuleSoft no longer gets stuck in a loop.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24027064</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Managing model wallets through the MuleSoft Agent no longer requires you to provide an environment ID.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24027144</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Model wallets now appear in the model proxy route editor for organizations that have more than one environment.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24043182</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Tokens Saved</strong> column on the model proxy <strong>Optimizations</strong> tab now shows actual values instead of always showing 0.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24054184</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Budget Management now includes an environment switcher, so you can view budgets across all your environments instead of only one.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24060216</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Organizations</strong> filter on the MCP server and agent catalogs now shows the correct count and pagination, applies the expected checkbox behavior, and no longer shows a stale empty state when you open it from a deep link.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24063692</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-31-2026)August 31, 2026

### [](#whats-new-8)What’s New

#### [](#features)Features

- You can now deploy agent networks to Anypoint Runtime Fabric (RTF) targets. Your RTF deployment must be on version 3.0.277 or later.
    
    For more information, see [Deploy Agent Network Instances](https://docs.mulesoft.com/agent-network/latest/agent-network-deploy-targets).
- You can now deploy agent networks that do not include a registry.
- Agent networks now support the [Extended Agent Card](https://a2a-protocol.org/latest/specification/#3111-get-extended-agent-card) from the Agent2Agent (A2A) Protocol specification, enabling richer agent metadata and discovery capabilities.
- You can now connect the enhanced experience to AWS Secrets Manager, Azure Key Vault, or HashiCorp Vault so API keys and other credentials stay in your secrets manager. MuleSoft stores only metadata, such as secret names and paths, not the secret values. It reads the secret from your vault when a model proxy or other service needs it.
    
    For more information, see [Use Credentials Stored in External Vaults](https://docs.mulesoft.com/agent-fabric/vaults-manage).
- You can now contain a rogue AI agent before it leaks data, takes unauthorized actions, or runs up costs. Stop that agent’s requests from reaching your models, then restore access if the containment was a false positive.
    
    For more information, see [Detect and Contain Rogue Agents](https://docs.mulesoft.com/agent-fabric/rogue-agents-detect-and-contain).
- Cost Management now includes budget management. Set spending budgets for your model wallets, track spend against each budget, and manage budgets across providers and models from the **Budgets** tab.
    
    For more information, see [Budgets Tab](https://docs.mulesoft.com/agent-fabric/costs-manage#budgets-tab).
- The Cost Management **Optimizations** page now includes an **Agents** tab, so you can review token usage and optimization opportunities for your agents alongside model proxies and MCP servers.
    
    For more information, see [Filter and Search](https://docs.mulesoft.com/agent-fabric/costs-manage#filter-and-search).
- You can now create, edit, delete, and list model wallets, which allocate token budgets that are granted only when a request’s claims match the wallet’s required claims. Manage model wallets from the UI or through the MuleSoft Agent.
    
    For more information, see [Cap Spend for Callers of Model Proxies](https://docs.mulesoft.com/agent-fabric/model-wallets-manage).
- You can now edit instances for model proxies, APIs, agents, and MCP servers from the service detail page or the instance detail page, without switching to Anypoint Platform.
- Model Proxy now supports semantic caching, TLS security for provider connections, external vault–based provider authentication, and the Model Proxy Request Compression policy.
    
    For more details about updates to model proxy, see [Model Proxy Release Notes](https://docs.mulesoft.com/jp/release-notes/gateway/model-proxy-release-notes).
- MCP Bridge now exposes tool output schemas as part of the MCP specification, so you can connect servers built with MCP Bridge to Agentforce.
- These SaaS connectors are now available in the Trusted MCP catalog: Wix, WordPress.com, Hootsuite, Descript, Intercom, Front, and LiveChat.
- You can now create an A2A bridge to make a non-A2A agent A2A-compliant so that Agent Fabric can discover, govern, and orchestrate it alongside native A2A agents.
    
    For more information, see [Make an Agent A2A-Compliant](https://docs.mulesoft.com/agent-fabric/services-create-a2a-bridge).
- You can now use OAuth 2.0 Authorization Code for Microsoft Copilot Studio scanners to create, authorize, and test the provider connection before you continue scanner setup.
    
    For more information, see [Scanner OAuth Authorization](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers#scanner-oauth-authorization).
- You can now apply universal policies to your API instances and manage the resulting native policies. A universal policy is defined once and applied as the correct native policy on each supported gateway.
    
    For more information, see:
    
    - [Apply Open Policies](https://docs.mulesoft.com/agent-fabric/governance-policy-library-apply)
    - [Create and Manage Instances of Services](https://docs.mulesoft.com/agent-fabric/instances-add)
    - [Apply and Manage Policies](https://docs.mulesoft.com/agent-fabric/policies-apply-manage)
- API scanners now write policies from these provider platforms: Google Apigee, Azure API Management, and Kong Gateway. For these providers, policy results are visible from each discovered API in Portfolio > APIs > Policies.
    
    For more information, see:
    
    - [Agent Fabric Overview](https://docs.mulesoft.com/agent-fabric/)
    - [View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details)
    - [Enable Automated Service Discovery](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers)
    - [Scanner Prerequisites by Provider](https://docs.mulesoft.com/agent-fabric/scanners-prerequisites-reference)
    - [View Scanner History and Settings](https://docs.mulesoft.com/agent-fabric/scanners-view-details)
    - [Run and Manage Scanners](https://docs.mulesoft.com/agent-fabric/scanners-manage)
    - [View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details)
- You can now track remediation and scan status in the **Akamai Security Findings** table on the **Conformance** tab.
    
    For more information, see [Track Remediation and Scan Status](https://docs.mulesoft.com/agent-fabric/akamai-risk-correlation#track-remediation-and-scan-status).

#### [](#enhancements)Enhancements

- Cost Management optimization for MCP servers now includes policy recommendation cards with an **Apply** action, a sortable potential-savings column, savings framed in dollars per month, applied policies grouped by category, and a benchmark of the top MCP servers across the top models.
- The **Optimizations** and **Budgets** dashboards now include a toggle to switch between dollar and token views.
- MCP Bridge overview pages now group tools by the source API they were generated from, with a link to each API’s Exchange page.
- MCP Bridge tool editing now includes a resource filter and instance-type badges, and you can add a TLS context and customize HTTP request mappings on a deployed MCP server.
- You can now configure inbound and outbound TLS contexts when you create or modify an MCP Bridge, and Model Proxy now supports TLS context configuration for upstream connections.
- You can now edit a model proxy’s deployment configuration inline, including its base path, gateway target, and consumer endpoint, with a warning when a change requires redeployment.
- The Portfolio **Filters** menu now includes an **Organizations** group, so you can narrow the catalog to specific business groups and hide public MuleSoft catalog assets.
- MuleSoft for Teams is now available as a limited availability feature. Install the MuleSoft for Teams app to interact with MuleSoft directly from your Microsoft Teams tenant, receive platform alerts in channels, and use MuleSoft Agent to list APIs, view MCP servers, check governance, and perform other management tasks. To request access, contact your account executive.
    
    For more information, see [Integrate the Enhanced Experience with Microsoft Teams](https://docs.mulesoft.com/agent-fabric/teams-integrate).
- The MuleSoft app for Microsoft Teams is now available in additional regions.
- The MuleSoft Agent in Slack and Microsoft Teams now uses a refreshed set of cards for listing and viewing services, instances, and policies, and for applying a policy.
- You can now filter your alerts and bulk-assign a Microsoft Teams channel as the delivery destination, with a confirmation step that lists the affected alerts.
- When you ask the MuleSoft Agent to do something it doesn’t have a tool for, it now explains what it can do and offers to report the limitation.
- MuleSoft Agent semantic search is recalibrated to return more accurate and relevant results.
- Portfolio, service detail, instance detail, and policy pages load faster.

#### [](#changes)Changes

- In a model proxy route, the **Model** field is renamed to **Request model override**, and **Not applicable** is renamed to **Use model from request**, to clarify that the field overrides the model specified in the incoming request.
- The MuleSoft Agent panel is now hidden by default unless the MuleSoft Agent feature is enabled for your organization, and it’s hidden in trial accounts. Previously, the panel could appear for users who couldn’t access the feature.

### Fixed Issues

- Improved performance for agent network operations.
- Fixed issues with LLM connectivity and Gemini 3 model integration.

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MuleSoft Agent now returns results when you search for assets by type, instead of returning none.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23149216</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MuleSoft Agent no longer returns a "No generations found in stream" error in the agent panel, Slack, and Teams.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23927589</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Switching to a child business group now returns correct results for the MuleSoft Agent in Microsoft Teams.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23927098</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Your business group selection is now preserved when you refresh the page or open the enhanced experience in a new tab.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23444044</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Installing and uninstalling the MuleSoft Slack app now works correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23632725</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A clearer error message now appears when a user who isn’t an organization admin tries to connect Slack to Anypoint Platform.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23360453</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Agent notifications now deliver to Microsoft Teams instead of failing with an SSL error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23649227</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reinstalling the MuleSoft app in Microsoft Teams now recovers automatically from an installation conflict, matching Slack behavior.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23651771</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now connect Microsoft Teams to a second organization that uses the same Microsoft Entra tenant.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23972001</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Notifications now display the tenant ID instead of the MuleSoft organization ID.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23902550</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Toast messages are no longer truncated in the notification list.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23902562</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Testing the connection to an unreachable or invalid MCP server URL now returns a clear validation message instead of a server error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23480369</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP server detail pages now show connected APIs, because connection metadata is preserved on MCP server upstreams.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23748233</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Creating a model proxy from a child business group no longer redirects you to the parent business group.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23930690</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The topics and model fields are now populated when you edit an existing model proxy that uses semantic caching.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23792167</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Omni Gateway dropdown in the model proxy wizard now lists all gateway targets instead of only the first page.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23845232</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Permissions are now consistent between the model proxy gateway and route-configuration APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23845221</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Fallback model dropdown in the model proxy route editor no longer renders empty when a model wallet is enabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23996495</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The provider badge for Amazon Bedrock AgentCore now displays correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23995654</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Smart Response Trimming payload optimization policy now saves a complete model proxy URL.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23561570, W-23956373</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Payload optimization opportunities now appear for instances whose average token usage doesn’t cross the display threshold.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23653988</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Testing credentials for an OpenAI model proxy in the payload optimization policy now works.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23688845</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Discovered tile on the home page no longer over-counts forked MuleSoft public templates.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23630949</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The agents catalog count no longer includes agent-network rows, so the count matches the assets shown.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23631818</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-28-2026)August 28, 2026

### [](#whats-new-9)What’s New

#### [](#features-2)Features

- The Kong Gateway scanner now detects gRPC and GraphQL protocols and assigns the correct service type for these services. Services that use other protocols are registered as service type REST for now. MuleSoft plans to support more protocols in a future release.
    
    For more information, see [Protocol to Service Type Mapping](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers#protocol-to-service-type-mapping).

## [](#august-24-2026)August 24, 2026

### What’s New

- Use MuleSoft Vibes, Anypoint Code Builder, or the Anypoint CLI to undeploy agent networks and unpublish Exchange assets associated with those networks.
    
    For more information, see [Deploy Agent Network Instances](https://docs.mulesoft.com/agent-network/latest/agent-network-deploy-targets) and [Publish Agent Network Assets](https://docs.mulesoft.com/agent-network/latest/agent-network-publish).

### Fixed Issues

The release addresses this enhanced MuleSoft experience issue:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Expose as MCP Server</strong> action now appears for APIs that have a deployable instance, even without a configured consumer endpoint.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23922779</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-6-2026)August 6, 2026

### [](#whats-new-11)What’s New

#### [](#features-3)Features

- Playgrounds are now available for APIs and MCP servers. Use the **Playground** tab on a service detail page to explore endpoints and tools, configure and send requests, and inspect responses without leaving the enhanced experience.
    
    For more information, see [Test Services with Playgrounds](https://docs.mulesoft.com/agent-fabric/playground-overview), [Test APIs in the API Playground](https://docs.mulesoft.com/agent-fabric/playground-api), and [Explore MCP Server Tools in the MCP Playground](https://docs.mulesoft.com/agent-fabric/playground-mcp).
- The Akamai scanner is now available to map external security findings to the right services in **Portfolio**. Add the scanner to scan APIs, surface security findings, and apply governance strategies from the portfolio. The scanner doesn’t import or register third-party services. It correlates risk scores, findings, and incidents in one governance workflow.
    
    For more information, see [Correlate Risk Using Akamai API Security](https://docs.mulesoft.com/agent-fabric/akamai-risk-correlation) and [Work with Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-work-with-strategies).
- Additional Trusted MCP server SaaS integrations are now available, and ready-to-use MCP client configuration snippets help you connect popular MCP clients faster.
- Model Proxy now supports the Anthropic API format and native Anthropic models.
    
    See [Supported LLM Providers](https://docs.mulesoft.com/agent-fabric/model-proxy#supported-llm-providers).
- API scanners now read policies from these provider platforms: Amazon API Gateway, Google Apigee, Azure API Management, and Kong Gateway. For these providers, policy results are visible from each discovered API in **Portfolio** > **APIs** > **Policies**.
    
    After connecting to a third-party API gateway provider, you can govern discovered APIs through the same governance workflow used for Anypoint Platform APIs. This enables unified governance across multiple gateway platforms.
    
    For more information, see:
    
    - [Enable Automated Service Discovery](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers)
    - [View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details)
    - [Create Governance Strategies with Your IDE](https://docs.mulesoft.com/agent-fabric/governance-create-strategy#create-with-ide)
    - [Govern Third-Party Provider APIs](https://docs.mulesoft.com/agent-fabric/governance-govern-third-party-apis)
    - [Monitor Cross-Gateway Conformance](https://docs.mulesoft.com/agent-fabric/governance-monitor-cross-gateway-conformance)

#### [](#enhancements-2)Enhancements

- The Scanner details page now includes an Activity Log with a real-time timeline of scan progress events.
    
    For more information, see [View Scanner History and Settings](https://docs.mulesoft.com/agent-fabric/scanners-view-details).
- MCP Bridge now lets you edit tool input schemas, customize tool HTTP request mappings and headers, and expose tool output schemas as part of the MCP specification.
- Cost Management now lets you edit optimization policies and is available from the Ask MuleSoft sidebar.
- The LLM proxy credential test now distinguishes between credentials that can’t be verified and credentials that are invalid.
- LLM Proxy is now renamed to Model Proxy.
- Previously in agent network 2.0, connection and broker IDs were restricted to lowercase letters, numeric characters, and non-trailing underscores. You can now use standard naming conventions, such as upper case letters, dashes, and periods for these IDs.
- To resolve common deployment errors, see [Resolve Agent Network Deployment Errors in Anypoint Code Builder](https://docs.mulesoft.com/agent-network/latest/agent-network-deploy-targets#resolve-issues).

### Fixed Issues

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MCP server creation success screen now displays a persistent runtime authentication warning banner instead of stacked notifications.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22323999</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Agent detail policy views no longer show a misleading "No instances covered" message for environment types that have no instances.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22416846</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Portfolio catalog and entity pages now load faster and filter more reliably.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22580671</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Anypoint MCP Bridge now returns tool input schemas in valid JSON Schema format in <code>tools/list</code> responses.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22602876</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Platform MCP server tools now match filter values to stored display labels, returning correct results.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22850282</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Apply Policy agent action now displays available policies immediately instead of showing none during an initial delay.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23011916</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The agent no longer directs you to a nonexistent automated policy creation page.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23012045</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The agent no longer gets stuck on the Environment field when prefilling a governance strategy form.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23091457</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Ping</strong> operation now works correctly in MCP Bridge.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23128311</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management now displays metrics for Twilio MCP server instances.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23141551</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API catalog filter options now include values from all assets instead of only the first page of results.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23330370</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Long LLM responses are no longer dropped mid-stream.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23366770</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The policy version selector on the policy configuration page now lists versions in order.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23385993</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management now surfaces Payload Optimization opportunity cards even when the Payload Optimization policy is not yet applied.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23402200</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Correlation policies now apply correctly to instances.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23470169</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management policy names no longer display underscores.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23475812</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MuleSoft Agent prompt now works for users who are granted agent permission only in a child business group.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23478614</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MCP server creation wizard now shows an accurate message when the blocker is a missing Exchange permission.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23495332</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management Payload Optimization Smart Response Trimming now works regardless of sub-policy order.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23515804</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Notification labels now match Anypoint Platform.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23522019</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The agent no longer rejects legitimate platform questions as off-topic.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23528364</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The agent no longer loops when discovering assets that include nested environment fields.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23564370</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management now uses the latest policy version for Trusted MCP servers.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23574980</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management now surfaces Payload Optimization opportunities in instance modals even when projected savings are below the display threshold.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23632337</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-15-2026)July 15, 2026

### [](#whats-new-12)What’s New

#### [](#features-4)Features

- The new Payload Optimization policy page lets you configure token-reduction strategies, including payload sanitization and TOON encoding, as toggleable sub-policies.
- Cost Management now surfaces Payload Optimization sub-policies as opportunity cards, so you can act on top token-savings recommendations directly from the Cost Management page.
- The new MCP Tools Progressive Disclosure policy enables you to reduce context window token cost by exposing tools on demand through search. Apply the policy Cost Management.
- Instance detail pages now display the consumer endpoint URL, including the base path, so you can copy a callable URL without switching to Anypoint Platform.

#### [](#enhancements-3)Enhancements

- Tool Mapping policy configuration now includes a version selector, so you can update the policy to a new version.
- Applied policies now display a "New version available" indicator when a newer version is available.
- The model proxy overview now shows the configured fallback route and semantic prompt guard as summary cards, so you can review them without entering edit mode.

### Fixed Issues

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MCP server <strong>Create &amp; Deploy</strong> button now displays progress notifications instead of internal provisioning steps.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22477443</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The monitoring summary page now loads successfully and no longer times out because of backend connectivity failures.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22561882</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP server creation no longer pre-selects a gateway without a public URL, preventing validation errors during review.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22569213</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP server detail pages now open correctly even before the asset is fully indexed, instead of redirecting to the MCP server list.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22668860</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Name and path validation is improved during MCP server creation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22730633</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Policy views for externally managed gateway instances now return an empty policy set instead of a 404 error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22850289</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Run discovery scan</strong> quick action in the agent panel now performs the same scan as the <strong>Run discovery scan</strong> button on scanner pages.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22855741</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP tool input schemas now display complete information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22903101</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Long text entered in the agent panel input box now stays within its container.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23012031</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Support Credentials</strong> toggle in Cross-Origin Resource Sharing policy configuration is now enabled, matching earlier behavior.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050595</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Health Check policy configuration now routes you to the alert builder to create an alert after the policy is applied.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050597</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Injection Protection policy configuration now provides a multi-select dropdown for built-in protections instead of a free-form text field.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050599</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Policy configuration forms with nested fields no longer add an empty row that caused save errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050623</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Navigation from the agent panel to a specific agent’s detail page now works correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23091579</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Availability drill-downs now display the availability metric instead of the reliability metric.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23111937</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Time-series chart drill-downs now display the time bucket you select instead of an adjacent one.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23111946</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Agent portfolio search now returns agents that also appear in the main UI search.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23113003</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Tool-mapping descriptions are no longer duplicated when a tool’s summary and description match.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23130198</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Agent responses now display consistently in chat history.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23131703</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management token-savings projections in the instance detail modal now update to match the selected timeframe instead of always using the 30-day period.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23140133</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The trusted MCP wizard footer now adjusts correctly when the sidebar is collapsed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23176162</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management tool optimization now displays an error message when your organization lacks Agentforce access instead of failing silently.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23178835</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Acronis test-connection operations now succeed by using the correct tenant filter.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23181533</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Editing a policy no longer disables or unchecks unrelated fields whose names end in <code>header</code> or <code>headers</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23186039</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Model Based Routing policy configuration now displays the selected version after you change and save it.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23200921</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management tooltips now render with a solid background for better readability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23312200</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management now displays estimated saved tokens correctly when optimization strategies are active.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23319697</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-14-2026)July 14, 2026

### What’s New

Build agent networks with predictable, governed orchestration using [Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html) — a graph-based language that gives you explicit control over how brokers coordinate agents, tools, and LLMs.

In Agent Network 2.0, agent brokers use guided determinism to separate LLM-powered reasoning from deterministic control flow. With guided determinism you get intelligent decision-making where you need it and guaranteed execution paths everywhere else:

- Define broker orchestration as a graph of nodes, edges, and triggers in Agent Script (`.agent`) files. Each node performs a discrete step — either an LLM-powered action like classification or a deterministic action like routing — giving you full visibility and control over execution order.
- Use probabilistic nodes for complex, open-ended decisions that require nuanced judgment, such as ticket severity classification or intent recognition.
- Use deterministic nodes to enforce fixed execution paths once a key decision has been made, ensuring reliable, rule-based behavior across operational flows.
- View a graph-based visual canvas alongside Agent Script code.
- Organize projects with a dedicated `/brokers` directory containing `.agent` files alongside your `agent-network.yaml` registry and context definitions.
- Communicate across agents using version 1.0 of the Agent2Agent (A2A) Protocol specification.
- Create and configure agent networks using natural-language prompts in MuleSoft Vibes, including broker graph design, node configuration, and Exchange asset integration.
- Build, publish, and deploy agent networks in CI/CD environments using the Anypoint CLI plugin.

For more information, see [Building Agent Networks for Agent Fabric](https://docs.mulesoft.com/agent-network/latest/agent-network-overview).

## [](#july-2-2026)July 2, 2026

### What’s New

- Model proxies now supports multiple routes to the same LLM provider and can filter requests to different routes with headers.

### Fixed Issues

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manual API registration now processes uploaded .zip files without errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22441824</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manual API registration now processes uploaded JSON and YAML files without server errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22441846</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Portfolio page headers and toolbars now remain fixed at the top when scrolling.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22454943</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Newly created API instances now appear immediately in the instance list.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22461347</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Basic Authentication policy password fields now mask input correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22476294</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Slack Agent now processes Omni Gateway requests without errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22518488</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Pre-selected paths in MCP Server creation no longer display validation errors during review.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22599092</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Slack Agent responses now focus on available actions instead of describing unavailable creation workflows.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22642526</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP transcoding operations now correctly handle body literals without affecting upstream policies.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22642906</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Gateway detail page links now redirect to Anypoint Runtime Manager with the correct environment scope.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22708401</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Outbound OAuth 2.0 Credential Injection policies now allow setting Client ID and Secret.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22815084</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Policy listing views now clearly distinguish between inbound and outbound policies.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22923681</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Model proxy asset creation now handles Exchange API responses without HTTP 502 errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22927281</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP Server tool lists now return all available tools without truncating results at 512 items.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22928504</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Portfolio page provider filters now display all configured providers instead of a static list.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22928563</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Portfolio page filters now handle large result sets without returning empty results.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22928667</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OAuth 2.0 test connection operations now work correctly when creating an MCP server.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22965458</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API specification overviews for gRPC APIs now populate correctly in the India region.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22966440</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A2A PII Detector policy configuration now supports multi-select for PII types.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050572</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP PII Detector policy configuration now supports multi-select for PII types.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050575</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>LLM PII Detection policy configuration now supports multi-select for PII types.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050578</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Model Based Routing policy configuration now includes Match Headers and isFallback Entry fields.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050585</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Client ID Enforcement policy configuration now displays Client ID Expression and Client Secret Expression fields when Custom Expression is selected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050592</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JWT Validation policy configuration now includes JWT Signing Key Length, conditional JWT Key fields, and Client ID Expression.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050601</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Credential Injection API Key policy configuration now displays auth-type-dependent fields for custom headers, API keys, and client credentials.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050605</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Credential Injection OAuth 2.0 policy configuration now displays grant-type-dependent fields for Client Credentials and Password grant types.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050608</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OAuth 2.0 OBO Credential Injection policy configuration now displays all grant-type-dependent fields.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23050613</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Agent registration workflow now uses correct naming conventions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23064092</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP Server creation now displays clear, actionable error messages when credential validation fails.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23073090</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Acronis credential test operations now work correctly with network allowlist configurations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23085376</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Public Agent detail pages no longer display delete icons.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23090929</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>POST tools created from MCP bridge connections now correctly include all input parameters.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23128385</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MuleSoft Agent now displays correctly for users who have been enabled in child business groups.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23182443</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-22-2026)June 22, 2026

### [](#whats-new-15)What’s New

#### [](#enhancements-4)Enhancements

- Notifications are now available, allowing you to configure and receive alerts for service health and governance events.
    
    For more information, see [Configure Notifications for Alerts](https://docs.mulesoft.com/agent-fabric/alerts-configure-notifications).
- MuleSoft Agent is now available. Manage your MuleSoft environment with MuleSoft Agent, an agentic experience available in the control plane. Use MuleSoft Agent to create scanners, apply policies, deploy instances, and perform other management tasks. To request access, contact your account executive.
    
    For more information, see [Use the MuleSoft Agent](https://docs.mulesoft.com/agent-fabric/ai-assistant-use).
- MuleSoft for Slack is now available. Install the MuleSoft Slack app to interact with the MuleSoft Platform directly from your Slack workspace, send platform notifications to Slack channels or direct messages, take platform actions, and ask questions about your MuleSoft organization.
    
    For more information, see [Integrate the Enhanced Experience with Slack](https://docs.mulesoft.com/agent-fabric/slack-integrate).

### Fixed Issues

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Inactive instances now display correctly across both pipeline and summary views.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22456216</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Instance detail pages now display environment names correctly instead of showing only environment types.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22455820</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Instance detail page headers now display correctly with proper styling and element positioning.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22455880</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Governance strategy deletion now completes successfully without returning errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22476104</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MCP Server creation flow no longer displays premature "select at least one tool" warnings during loading or when no operations exist.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22490327</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP Server creation now displays helpful error messages when incorrect credentials are provided.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22570827, W-22570738</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Connected asset graph links on agent pages now navigate directly to entity detail pages instead of list pages.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22571289</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management recommendation cards now display in strict descending order by projected savings.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22586604</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Text overflow issues on MCP Server creation pages are resolved.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22598973, W-22622184</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Auto-generated MCP tool names now follow snake_case convention and use operation names instead of API asset prefixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22601645</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Continue</strong> button now enables correctly after editing optimized tool names and descriptions in Tool Mapping policy imports.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22603960</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MCP Tool Response Sanitization policy now displays values that match Anypoint settings.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22692504</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Chat input fields in Cost Management now handle long prompts without overflowing the container.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22692107</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Consumer endpoints now display correctly and no longer intermittently show implementation URLs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22696329</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Gateway URLs in MCP Server creation now update correctly instead of remaining stuck at default demo URLs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22696327</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Scan summaries now correctly display skipped services in provider scan results.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22701129</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management optimization estimations now correctly check input schemas.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22709243</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Credential input fields in the MCP Server wizard now display correct validation messages.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22730686</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Azure API Management providers now display correctly in the provider listing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22730614</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now delete MCP assets from the catalog when they have zero instances.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22732824</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Model proxy Bedrock routes now correctly clear empty session tokens when switching from STS to long-term IAM credentials.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22769399</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Scanner deletion operations now complete cleanly without displaying stale scanner data.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22779340</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cost Management optimization operations now display loading indicators correctly for individual rows instead of all rows.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22781792</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Consumer endpoint URLs for trusted MCP servers now include the correct <code>/mcp</code> path.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22782195</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Read-only operation selection in MCP bridge SaaS actions now correctly deselects PUT operations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22784169</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The JWT Validation policy configuration form now includes the JWT Key input parameter.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22795041</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Service catalog counts now display consistently between the UI and MCP server counts.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22795809</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Provider pages now reload correctly when switching Business Groups.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22795416</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Provider filters on the Agents portfolio page now return correct results for all providers including Amazon Bedrock AgentCore and Azure AI Foundry.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22910173</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP Basic Authentication configuration for Client ID Enforcement policies now works correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22923781</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now edit policy configurations for all policy types.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22923643</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Rate Limiting policy search now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22923811</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OAuth2 OBO Credential Injection now works correctly for outbound policies.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22924163</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cross Origin policy forms now properly disable the <strong>Support Credentials</strong> option when applicable.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22924051</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Tool response size limits now prevent oversized responses from exceeding client token limits.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22947243</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Scanner connection tests for Vertex AI now return descriptive error messages on failures.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22947245</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API instance upstream URLs now update correctly when editing trusted MCP server configurations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22971120</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Monitoring and performance modules now load correctly without modularity errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22999188</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>All Versions</strong> filter label now displays correctly on monitoring pages instead of showing MISSING_KEY errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23003583</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP bridge instances now display availability status correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23003437</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Asset search now validates query parameters correctly and no longer accepts empty queries.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22962129</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Agent and MCP detail pages now display enriched metadata correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22992220</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-18-2026)June 18, 2026

### Fixed Issues

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Performance</strong> page now displays monitoring data correctly for organizations in the India cloud.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22997947</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Monitoring data now resolves to the correct environment when organizations contain multiple environments of the same type.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23007726</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Instances</strong> column header now displays <strong>Env Type</strong> instead of <strong>Environment</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22418037</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Edit</strong> action now appears in the action menu on MCP Server detail pages in EU, Japan, and Canada clouds.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22693560</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudFront URL access for file downloads now works correctly in Japan and Canada clouds.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22686958</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-11-2026)June 11, 2026

### What’s New

This release includes security updates and improvements to the enhanced MuleSoft experience.

### Fixed Issues

The release addresses these enhanced MuleSoft experience issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now deploy, edit, and delete MCP servers that share the same name.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22603005</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Auto-generated MCP tool names no longer contain spaces, ensuring compliance with the MCP specification.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22816476</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now open service detail pages from the Services catalog while viewing the root Business Group context.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22696491</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Governance Insights reports now display policy rulesets and instances correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22710201</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Environment filter on the Gateways catalog page now correctly filters the displayed gateways by the selected environment.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22778035</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Provider filter on portfolio pages (Agents, APIs, MCPs) now correctly returns services associated with the selected provider.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22815822</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Vitest library is upgraded to 4.1.8 to address a reported security vulnerability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22777847</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Automated policies configured at both organization and environment levels now display correctly without duplicated policy activity.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22735582</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Policy direction (inbound or outbound) now displays correctly under application methods instead of showing generic instance policy labels.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22801826</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A cross-tenant security vulnerability that allowed unauthorized access to Kong gateway plugin configurations across organizations is resolved.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22803601</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Public MCP Server and Agent assets no longer allow unmanaged instance creation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22733185</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP server provisioning status now updates more reliably while reducing unnecessary refresh cycles.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22725529</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Third-party libraries are updated to resolve reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22618670</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#may-28-2026)May 28, 2026

### What’s New

- You can now manage agents, APIs, MCP servers, model proxies, and gateways from one portfolio experience, so teams can govern and operate AI integrations without switching between separate tools.
    
    For more information, see [Learn About Agent Fabric](https://docs.mulesoft.com/agent-fabric/learning-map-agent-fabric) and [Agent Fabric Overview](https://docs.mulesoft.com/agent-fabric/).
- You can now add services through provider-based discovery or manual registration, so teams can onboard both cloud-managed and custom services faster.
    
    For more information, see [Add Services to Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-add-to-portfolio), [Connect to Service Providers](https://docs.mulesoft.com/agent-fabric/services-connect-providers-to-add), and [Register Services Manually](https://docs.mulesoft.com/agent-fabric/services-register-manually).
- You can now create MCP servers by selecting source systems and publishing tools and resources for MCP clients, so you can more easily expose existing APIs and SaaS systems through MCP workflows.
    
    For more information, see [Create MCP Servers with MCP Bridge](https://docs.mulesoft.com/agent-fabric/services-create-mcp-server).
- You can now add semantic services with Basic and Advanced scale models, so LLM-driven requests route with improved context awareness as traffic grows.
    
    For more information, see [Configure Semantic Routing Services](https://docs.mulesoft.com/agent-fabric/model-proxy-semantic-service).
- You can now apply governance strategies across supported service types, so teams can enforce conformance and cost controls more consistently.
    
    For more information, see [Create Governance Strategies](https://docs.mulesoft.com/agent-fabric/governance-create-strategy) and [View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details).
- Scanner operations now support lifecycle workflows for running, pausing, editing, and deleting scanners, so provider discovery stays current with less manual overhead.
    
    For more information, see [Enable Automated Service Discovery](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers) and [Run and Manage Scanners](https://docs.mulesoft.com/agent-fabric/scanners-manage).
- Service detail pages now centralize instance creation and management workflows for supported catalogs, so teams can align deployment operations with governance and monitoring workflows.
    
    For more information, see [Create and Manage Instances of Services](https://docs.mulesoft.com/agent-fabric/instances-add) and [View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details).

- Monitoring guidance now connects service health, detailed metrics, and token and response analysis, so responders can triage regressions faster.
    
    For more information, see [Monitor Services in Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-monitor), [View Detailed Metrics for Your Services](https://docs.mulesoft.com/agent-fabric/services-view-detailed-metrics), and [Manage Costs and Token Usage](https://docs.mulesoft.com/agent-fabric/costs-manage).
- You can now access the experience from Anypoint Platform, direct URLs, and supported coding assistants, so teams can work from existing workflow surfaces.
    
    For more information, see [Agent Fabric Overview](https://docs.mulesoft.com/agent-fabric/) and [Connect the Enhanced Experience to Claude Desktop](https://docs.mulesoft.com/agent-fabric/claude-desktop-connect).
- Service detail pages now clarify tab availability by service type, so operators can more easily find instance, governance, and conformance data by catalog.
    
    For more information, see [View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details).

## [](#april-29-2026)April 29, 2026

### What’s New

These Agent Fabric features are now available in Canada Cloud and Japan Cloud.

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Category</th>
<th class="tableblock halign-left valign-top">Feature</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="4"><p class="tableblock">Discoverability</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Agent Registry: Agent Assets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Agent Registry: MCP Assets (Including Public MCP Assets)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Agent Registry: LLM Assets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Agent Scanners</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"><p class="tableblock">Governance</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Agent, MCP, LLM instances in API Management</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A, MCP, LLM Omni policies</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Managed Omni Gateway in CloudHub 2.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Managed Omni Gateway in Anypoint Runtime Fabric</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Trusted Agent Identity</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCP Bridge</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="4"><p class="tableblock">Orchestration</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Agent Broker authoring with MuleSoft Vibes (Anypoint Code Builder)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Agent Broker authoring via YAML (Anypoint Code Builder)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Agent Broker deployment to CloudHub 2.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Agent Broker deployment to Anypoint Runtime Fabric</p></td>
</tr>
</tbody>
</table>

For details, see [Hyperforce Release Notes](https://docs.mulesoft.com/jp/release-notes/hyperforce/hyperforce-release-notes).

## [](#february-17-2026)February 17, 2026

### What’s New

- Exchange now supports GoDaddy ANS agents. You can now add a scanner to automatically discover and register GoDaddy ANS agents. GoDaddy ANS agents are verified by GoDaddy to be safe and secure. Govern and consume the agents in other applications.
    
    For more information, see [exchange::adding-godaddy-scanner.adoc](#exchange::adding-godaddy-scanner.adoc).

## [](#february-9-2026)February 9, 2026

### What’s New

- Agent Visualizer now includes search and filtering capabilities and MCP server and tool insights.
    
    For more information, see [Agent Visualizer Release Notes](https://docs.mulesoft.com/jp/release-notes/agent-visualizer/agent-visualizer-release-notes).

## [](#february-6-2026)February 6, 2026

### What’s New

- This release includes agent network project updates.
    
    See [Agent Network Project Updates](https://docs.mulesoft.com/jp/release-notes/code-builder/acb-release-notes#new-features-agent-networks-feb6-26).

## [](#january-30-2026)January 30, 2026

- In Anypoint Exchange, you can now add agent scanners to automatically discover and register AI agents across agent ecosystems on external platforms, which include Amazon Bedrock, Google Vertex AI, and Microsoft Azure Copilot. After the agents are registered, govern and consume them in other applications.
    
    For more information, see [exchange::discovering-and-importing-external-agents.adoc](#exchange::discovering-and-importing-external-agents.adoc).

## [](#january-23-2026)January 23, 2026

### What’s New

- Anypoint Exchange now includes an option to publish MCPs via URLs instead of uploading a schema file.
    
    For more information, see [Anypoint Exchange Release Notes](https://docs.mulesoft.com/jp/release-notes/exchange/anypoint-exchange-release-notes).
- You can now create and manage instances for publicly available MCP servers in API Manager.
    
    For more information, see [API Manager Release Notes](https://docs.mulesoft.com/jp/release-notes/api-manager/api-manager-release-notes).

## [](#january-15-2026)January 15, 2026

### What’s New

- This release includes agent network project updates and fixed issues.
    
    See [Agent Network Project Updates](https://docs.mulesoft.com/jp/release-notes/code-builder/acb-release-notes#new-features-agent-networks-jan15-26).

## [](#december-11-2025)December 11, 2025

### What’s New

- This release includes agent network project updates and fixed issues.
    
    See [Agent Network Project Updates](https://docs.mulesoft.com/jp/release-notes/code-builder/acb-release-notes#new-features-agent-networks-dec11-25).

## [](#november-4-2025)November 4, 2025

### What’s New

- This release includes updates to agent network projects.
    
    See [Agent Network Project Updates](https://docs.mulesoft.com/jp/release-notes/code-builder/acb-release-notes#agent-networks-nov-25).

## [](#october-3-2025)October 3, 2025

### What’s New

- Discover agents and MCP servers with Anypoint Exchange.
    
    For more information, see [Anypoint Exchange Release Notes](https://docs.mulesoft.com/jp/release-notes/exchange/exchange-release-notes).
- Orchestrate agents across ecosystems with agent brokers, a context-aware routing service for agents and assets. For more information, see [Anypoint Code Builder Release Notes](https://docs.mulesoft.com/jp/release-notes/code-builder/acb-release-notes).
- Secure Omni Gateway Instances with Policies.
    
    For more information, see [API Manager 2.x Release Notes](https://docs.mulesoft.com/jp/release-notes/api-manager/api-manager-release-notes).
- Observe and visualize your agentic assets.
    
    - View metrics, logs, and traces for agentic assets in Anypoint Monitoring.
        
        For more information, see [Anypoint Monitoring Release Notes](https://docs.mulesoft.com/jp/release-notes/monitoring/anypoint-monitoring-release-notes).
    - Observe every agent interaction with Agent Visualizer, a visual map for your agent network.
        
        For more information, see [Agent Visualizer Release Notes](https://docs.mulesoft.com/jp/release-notes/agent-visualizer/agent-visualizer-release-notes).

## [](#see-also)See Also

- [Learn About Agent Fabric](https://docs.mulesoft.com/agent-fabric/learning-map-agent-fabric)
- [Troubleshoot Authentication and Connection Issues](https://docs.mulesoft.com/agent-fabric/troubleshoot)
- [Troubleshoot the MuleSoft Agent](https://docs.mulesoft.com/agent-fabric/ai-assistant-troubleshoot)
- [Known Issues](https://help.salesforce.com/s/issues)