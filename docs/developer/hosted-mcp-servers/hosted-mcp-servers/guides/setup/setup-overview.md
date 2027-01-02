---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 825c7ba7a9625b98397971a57949278151fea02f35110a7303e85f84ca67bf10
title: Set Up Your Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/setup/setup-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cb13b50935b24039a27ce52124c3dc5431a8beb227cc5a6b2227ba7da9f14cf
products:
  - Salesforce Platform
---
# Set Up Your Org

Before AI clients can connect to your Salesforce org through MCP, you need to configure authentication and access. This setup process is a one-time configuration that enables any MCP-compatible client to connect securely using OAuth 2.0.

## Choose How to Set Up Authentication

To connect an MCP client, register your agent in the Headless Toolkit App. Registering your agent sets up the External Client App for you in the background and applies agent security settings. You don't create or edit the External Client App yourself.

| Your Situation                                             | How to Set Up Authentication                                                                                                                                                                                                                                                   |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| You're setting up MCP for the first time                   | Register your agent in the Headless Toolkit App. You can't create a new External Client App with the MCP scope by hand.                                                                                                                                                        |
| You already connect through an External Client App for MCP | Your existing External Client App keeps working until December 8, 2027. See [About External Client Apps](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.md). To use the Salesforce MCP Server or the Metadata Grounding MCP Server, register your agent. These servers require a registered agent. |

In a production org, you can register an agent only if usage-based billing is enabled. To try hosted MCP servers without usage-based billing, use a sandbox or other non-production org.

After December 8, 2027, Salesforce blocks connections from External Client Apps with the MCP scope, and only registered agents can connect to hosted MCP servers. Register your agents before that date.

## Set Up the Headless Toolkit App

1. [Prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&type=5) for the Headless Toolkit App.
2. [Activate the MCP servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/activate-mcp-servers.md) that you want to use.
3. [Register your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&type=5) in the Headless Toolkit App.

## Before You Begin

- Make sure that you have the Manage Headless Toolkit permission set. It includes the Access Headless Toolkit, Manage Agent Identity, and View Agent Observability user permissions.
- Identify which MCP client you'll be connecting (Claude, ChatGPT, Cursor, Postman, or another MCP-compatible tool). If your client requires a callback URL, enter it in the **Redirect URL** field when you register your agent. Some agent configurations don't require a callback URL.

## Next Steps

- [Connect your MCP client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/client-connection/client-connection-overview.md).
- If you already connect through an External Client App, see [About External Client Apps](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.md) to review its settings.
