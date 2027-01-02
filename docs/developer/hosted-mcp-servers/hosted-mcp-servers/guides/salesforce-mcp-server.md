---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f284e4be82ccaa3397b642fbd60f538a75ac5780b5f7bb49ab07babb68b25b5
title: About the Salesforce MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/salesforce-mcp-server.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/salesforce-mcp-server.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1870a68d784db75bc5d1da59c80cb5b6bf3feded1e82c00eeba47b95d1309ef3
products:
  - Salesforce Platform
---
# About the Salesforce MCP Server

Salesforce offers multiple hosted MCP servers, but the Salesforce MCP Server brings the full breadth of Salesforce to any MCP-aware agent through a single connection. Instead of exposing thousands of features as individual tools, the server provides a small, stable set of tools backed by a library of Salesforce skills. Your agent's tool surface stays the same while the set of actions it can take keeps growing.

## Explore What the Salesforce MCP Server Offers

- **Salesforce-authored skills:** Salesforce has authored almost 1,700 skills, and counting. Agents can use these skills to work with records, users and access, custom objects and fields, Apex, Agentforce agents, Data 360, and more.
- **One connection across clouds:** The server works across Salesforce clouds and with AI partners, like Claude and ChatGPT.
- **Runtime discovery:** Your agent discovers the skills available to it at runtime through the Discover tool.



For the full list of tools, server URLs, and security controls, see [Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/salesforce-mcp.html).

To limit what your agent can access, use a hosted MCP server with a narrower scope, or build a custom MCP server. See [MCP Solutions for Headless Development](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/mcp-solutions.md).

## Transition from the Headless 360 MCP Server (Beta)

The Salesforce MCP Server is the generally available evolution of the Headless 360 MCP Server (Beta), which retires on March 8, 2027. The Salesforce MCP Server requires a registered agent, so your existing External Client App doesn't carry over. To move, follow the steps in [Register Your Agent and Connect](#register-your-agent-and-connect), and then replace the Headless 360 MCP Server URL with the Salesforce MCP Server URL in your MCP client.

## Register Your Agent and Connect

Before you connect an MCP client to the Salesforce MCP Server, activate the server and register your agent in the Headless Toolkit App. When you register an agent, the app sets up the External Client App for you in the background and applies agent security settings.

In a production org, you can register an agent and activate the Salesforce MCP Server only if usage-based billing is enabled. To try the server without usage-based billing, use a sandbox or other non-production org.

To connect:

1. [Prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&type=5) for the Headless Toolkit App.
2. [Activate the Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup/activate-mcp-servers.md) in your org, and copy the server URL from the server's detail page.
3. [Register your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&type=5) in the Headless Toolkit App.
4. [Connect your MCP client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection/client-connection-overview.md) to the server.

For billing information, see [Billing Considerations](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.md#billing-considerations).

## See Also

- [MCP Solutions for Headless Development](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/mcp-solutions.md)
- [Salesforce MCP Server Reference](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/salesforce-mcp.html)
- [AI partners](https://help.salesforce.com/s/articleView?id=platform.aif_ai_partners.htm&type=5) in Salesforce Help

