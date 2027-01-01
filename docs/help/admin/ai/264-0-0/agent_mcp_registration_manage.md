---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89c33646309d82f30e85a831b0205f9f1424455fccc144c0007680d91b6266b4
title: Manage MCP Server Registrations in Agentforce Registry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_registration_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 253df62bf4a8804bc3928a8956b45e1991da47407f94f5d47a321a1d1020bf0f
description: Edit your MCP server’s details, tools, and policies, or delete your MCP server registration entirely.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manage MCP Server Registrations in Agentforce Registry

Edit your MCP server’s details, tools, and policies, or delete your MCP server registration entirely.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

- **[Edit MCP Server Details](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_edit.htm&release=264.0.0&type=5)**  
    You can edit a server’s description. If your server uses OAuth 2.0, you can edit the identity provider URL, scope, client ID, and client secret. The server name, server URL, and authentication method aren’t editable.
- **[MCP Risk Score](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_risk_score.htm&release=264.0.0&type=5)**  
    When you register a third-party Model Context Protocol (MCP) server in Agentforce, Salesforce scans the server's tools and assigns each a risk score. Use the risk score to make informed decisions before allowing the server's tools to access your Salesforce data.
- **[Allow or Remove Access to MCP Tools](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_allowlist.htm&release=264.0.0&type=5)**  
    Add and remove MCP tools from your allowlist to manage access.
- **[Manually Apply Policies from an MCP Server Record Page](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_policies.htm&release=264.0.0&type=5)**  
    Apply a policy to your MCP server to control access, set usage limits, and ensure compliance. You can add Agentforce Gateway policies that are available to apply manually.
- **[Resolve Out-of-Sync MCP Server Issues](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_update.htm&release=264.0.0&type=5)**  
    MCP server providers own their servers and can change server and tool settings at any time. Server-side changes make your current registration settings out of sync, which can adversely affect agents that rely on MCP server tools. Agentforce identifies the issue, flags a registered MCP server or tool as Out of Sync, and notifies an admin. Resolve the issue by following the applicable steps.
- **[Delete an MCP Server Registration](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_delete.htm&release=264.0.0&type=5)**  
    Delete your server from Agentforce Registry to remove the connection to the server from Salesforce.