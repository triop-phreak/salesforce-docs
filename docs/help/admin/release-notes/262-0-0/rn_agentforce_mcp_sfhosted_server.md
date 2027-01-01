---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b6c9abe822d222d19d56ee6c5772b7717ab0fb32628e05caa01278317bc0039
title: Add Tools from Salesforce-hosted MCP Servers to Your Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_mcp_sfhosted_server.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_mcp_sfhosted_server.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8de50af4707bafb174162aea9947b93eca06e3de0bd14304214295590d334507
description: Agents can now use tools from MCP servers hosted on Salesforce. Authentication occurs in the context of the Salesforce user through an internal credential. Each agent calls the MCP tools with its own user's permissions. Previously, agents were able to get tools only from third-party MCP servers set up in the Agentforce Registry.
products:
  - Cross Cloud
release: "262"
---
# Add Tools from Salesforce-hosted MCP Servers to Your Agents

Agents can now use tools from MCP servers hosted on Salesforce. Authentication occurs in the context of the Salesforce user through an internal credential. Each agent calls the MCP tools with its own user's permissions. Previously, agents were able to get tools only from third-party MCP servers set up in the Agentforce Registry.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note This feature supports both standard (Salesforce-authored) and custom MCP servers hosted on Salesforce.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

**When:** This feature is available on a rolling basis starting the week of August 31, 2026.

**How:** In API Catalog, add the Salesforce-hosted MCP server (standard or custom), add the tools you want, and activate it. See [Manage Salesforce Hosted MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_manage_salesforce_hosted_mcp_servers.htm&type=5&language=en_US).

In Agentforce Registry, select **New** and add the Salesforce-hosted MCP server. Next, [allowlist](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_allowlist.htm&type=5&language=en_US) the tools you want Agentforce to use. Select from the tools that you added in API Catalog.

Finally, in Agentforce Builder, [add those actions to a subagent from the assets list](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_add.htm&type=5&language=en_US), the same way you add any other Salesforce action.

#### See Also

- [Manage Salesforce Hosted MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_manage_salesforce_hosted_mcp_servers.htm&type=5&language=en_US)
- [Allow or Remove Access to MCP Tools](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_allowlist.htm&type=5&language=en_US)
- [Add an MCP Tool Action to Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_add.htm&type=5&language=en_US)