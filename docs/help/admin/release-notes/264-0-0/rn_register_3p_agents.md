---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7e865d06eeae3aaa85353297273484503766c4381cc93d40e457f21994eb825
title: Register Third-Party Agents to Connect to Salesforce MCP Servers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_register_3p_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_register_3p_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a49f25b08491c899709f669ff613663306eafe47c87a81c8374461dcda3cb845
description: Instead of creating an external client app (ECA) to connect an agent to an MCP server, now register third-party agents like Claude in the Headless Toolkit App. Salesforce creates the ECA behind the scenes and issues the consumer key that you enter in your client. Previously, you created the ECA yourself to connect an agent to an MCP server. Agent registration replaces the ECA as the way agents connect to Salesforce MCP servers.
products:
  - Cross Cloud
release: "264"
---
# Register Third-Party Agents to Connect to Salesforce MCP Servers

Instead of creating an external client app (ECA) to connect an agent to an MCP server, now register third-party agents like Claude in the Headless Toolkit App. Salesforce creates the ECA behind the scenes and issues the consumer key that you enter in your client. Previously, you created the ECA yourself to connect an agent to an MCP server. Agent registration replaces the ECA as the way agents connect to Salesforce MCP servers.

With registration, you can:

- Assign an owner to each agent so that you know who's responsible for it.
- Control who can use an agent with a permission set.
- Narrow what an agent can reach with optional scopes.

After the Headless Toolkit App is available, Salesforce will block traffic from creating new ECAs with the mcp\_api scope, and only registered agents can reach Salesforce MCP servers. Existing MCP connections with ECAs will continue to work until Beta and GA MCPs are retired.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** The Headless Toolkit App is on a staggered basis starting December 8, 2026.

**How:** Before you begin, [prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&type=5&language=en_US). Then [register your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&type=5&language=en_US) in the Headless Toolkit App. The Headless Toolkit App helps you manage the third-party agents that connect to your Salesforce org. When you register a third-party agent, the app sets up an ECA for you. You also get Agentic Security, which helps you identify, scope, and review that agent’s activity.

#### See Also

- [_Salesforce Developers_: Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html)
- [_Salesforce Help_: Prepare Your Org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&language=en_US)