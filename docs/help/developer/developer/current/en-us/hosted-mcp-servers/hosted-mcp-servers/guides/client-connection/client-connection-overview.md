---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67eb2dd99e64275767b2c92a811d67e2be130f66c5d5b8240f60e1744ec20e33
title: Connecting an MCP Client
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/client-connection/client-connection-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d0d4e7c2d4c1645e25c68bab972e69120229b03ad6af67f6d82133649500067
products:
  - Salesforce Platform
---
# Connecting an MCP Client

Connecting a client to a Salesforce Hosted MCP Server is a process that involves both Salesforce Setup and your selected client application.

## Overview

Before you begin, [prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&type=5) and [register your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&type=5) in the Headless Toolkit App. The Headless Toolkit App helps you manage the third-party agents that connect to your Salesforce org. When you register a third-party agent, the app sets up an External Client App (ECA) for you.

To connect an MCP client, follow these steps in order:

1. **Set Up Authentication** — Registering a new agent sets up an External Client App (ECA) for you with authentication information that you can use to connect to Salesforce-hosted MCP servers. The Salesforce MCP Server and Metadata Grounding require a registered agent. You can't create an ECA manually and use it for a new connection to a Salesforce-hosted MCP server. See [Set Up Your Org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/setup/setup-overview.md).

   Previously, you could connect to Salesforce-hosted MCP servers through a manually created ECA with the `mcp_api` scope. This authentication path is deprecated but keeps working for now. To keep uninterrupted access to the platform, Salesforce recommends that you register your existing agent.

**note:** Salesforce Platform MCP servers are auto-enabled in Agentforce Vibes.

2. **Copy Your Agent's Credentials** — On Agent Identity, open your registered agent, click **Consumer Key and Secret**, and reauthenticate when prompted. Copy the consumer key and consumer secret. For an agent that runs on each user's local machine, copy only the consumer key.

3. **Configure Your MCP Client** — Add the [MCP server URL](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/server-urls.md) and your agent's consumer key to your selected client. For a provider (hosted) client, also add the consumer secret. Detailed instructions are available for:

   - [Postman](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/postman.md)
   - [Claude](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/claude.md)
   - [ChatGPT](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/chatgpt.md)
   - [Cursor](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/cursor.md)
   - [Agentforce Vibes](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/afv.md)

4. **[Test Your MCP Client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/testing/test-connection.md)** — Verify the connection - issue a natural language request through the client's chat interface and check for a response. For example, with an SObject server, enter `tell me some basic information about the Abbott Insurance account`. The client responds with details about the account, such as its industry, type, website, and phone number.

## Quick Start with Postman

> **Tip:** Before connecting a full LLM client, consider testing with [Postman](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/postman.md) first. Postman calls MCP tools directly and returns raw JSON without LLM interpretation so you can verify authentication, server connections, and tool responses before adding an AI model.

Postman supports OAuth 2.0 with PKCE natively and doesn’t require any additional software. It's the recommended first step for developers evaluating the integration.

## Tested Clients

Salesforce has tested these MCP clients. Other clients that support OAuth 2.0 Authorization Code with PKCE should also work.

| Client               | Notes                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| **Claude**           | Native MCP connector support; no additional software required                                    |
| **ChatGPT**          | Connect through Set Up Salesforce in ChatGPT; not supported through the Headless Toolkit App yet |
| **Cursor**           | Native OAuth support; no additional software required                                            |
| **Postman**          | Best tool for initial testing and debugging; recommended starting point                          |
| **Agentforce Vibes** | Auto-enabled; no additional software required                                                    |

To learn more about working with [AI partners](https://help.salesforce.com/s/articleView?id=platform.aif_ai_partners.htm&type=5), see Salesforce Help.
