---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01014c727bc74a54d45a014e19ea1c07382f6f670e39d29edb679d1446b80a74
title: Salesforce Hosted MCP Servers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/hosted-mcp-servers-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b8725f6808a867491d1ef69e4d77d526c1e6dac3085d750c5066e2c36afb52d
products:
  - Salesforce Platform
---
# Salesforce Hosted MCP Servers

Salesforce Hosted MCP Servers give AI agents a secure, governed way to interact with Salesforce data and automation. Using the open [Model Context Protocol (MCP)](https://modelcontextprotocol.io) standard, any compatible AI client—Claude, ChatGPT, Cursor, or a custom agent—can connect to a Salesforce org and act on behalf of authorized users.

Think of it as a universal connector: instead of building custom API integrations for each AI tool your team uses, you configure a server once in Salesforce, and any MCP-compatible client can connect to it by using standard OAuth-based authentication.

To bring the full breadth of Salesforce to your agent through a single connection, use the Salesforce MCP Server. See [About the Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/salesforce-mcp-server.md).

## What Is MCP?

MCP (Model Context Protocol) is an open-source standard for connecting AI applications to external systems. Salesforce Hosted MCP Servers use this protocol to turn on secure agentic interoperability. External AI agents can securely connect with your Salesforce data, assets, and logic safely within the Salesforce security perimeter and governance policies.

## When to Use This

Use Hosted MCP Servers when you have an AI client—a chatbot, coding assistant, or agent workflow—that must interact with Salesforce logic and assets. MCP is the right choice if:

- Your AI client already supports MCP (most major LLM clients do)
- You want per-user authentication so that agent actions respect each user's existing Salesforce permissions
- You want an admin-configurable, auditable integration rather than a custom-coded API connection

## Key Capabilities

- **SObject Operations**: Read, create, update, and delete Salesforce records with tools that respect field-level security and sharing rules
- **Custom Tools**: Expose Apex Invocable Actions, @AuraEnabled methods, Apex REST methods, Flows, and Named Queries as MCP tools without writing connector code
- **Product Integration**: Access Data 360 SQL queries, Tableau analytics, and more
- **Prompt Templates**: Use Prompt Builder templates from your MCP client
- **Secure Authentication**: Per-user OAuth 2.0 with PKCE ensures that agents operate with appropriate permissions

## Getting Started

To begin using Hosted MCP Servers:

1. [Prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&type=5) and [register your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&type=5) in the Headless Toolkit App.
2. [Set up your Salesforce org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup/setup-overview.md).
3. [Connect an MCP client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection/client-connection-overview.md) like Claude, ChatGPT, or Postman.
4. [Test your connection](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/testing/test-connection.md) to verify everything works.
5. Review [best practices](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/best-practices/best-practices-overview.md) for secure, effective deployment.

## Billing Considerations

In a production org, Salesforce Hosted MCP Servers require usage-based billing, and you may be billed for server usage. For details, see [Billing Considerations for Headless](https://help.salesforce.com/s/articleView?id=platform.aif_billing.htm&type=5) in Salesforce Help.

To enable usage-based billing, contact your account executive. To try hosted MCP servers without usage-based billing, use a sandbox or other non-production org.

## Learn More

- To learn about the Salesforce MCP Server, see [About the Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/salesforce-mcp-server.md)
- To choose the right MCP server for your use case, see [MCP Solutions for Headless Development](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/mcp-solutions.md)
- To learn about which Salesforce products support MCP, see [Products Supporting MCP](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/products-supporting-mcp.md)
- For detailed server documentation, see the [Servers Reference](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.html)

## Release Notes

For the latest updates, see [Salesforce MCP Servers](https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mcp_servers.htm) in the Salesforce Release Notes.
