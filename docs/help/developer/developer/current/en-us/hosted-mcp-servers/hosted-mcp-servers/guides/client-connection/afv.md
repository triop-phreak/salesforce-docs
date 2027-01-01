---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f421f7d2e5f746efa73ca1bfb43020b0a2825ffbb2074e3eb96be7f22efcc5e
title: Configure Agentforce Vibes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/client-connection/afv.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/afv.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63868349e5031f50fd5c9385168d0ed60335aff7480e970c5f461f770869df0d
products:
  - Salesforce Platform
---
# Configure Agentforce Vibes

Agentforce Vibes is a Visual Studio Code extension with native Salesforce authentication. Out of the box hosted MCP servers appear automatically in the Agentforce Vibes MCP Servers panel. You don't need to enter a consumer key or configure OAuth credentials. They are available for use as soon as they are enabled in the org.

## Prerequisites

Before connecting to a hosted MCP server:

- Install the Agentforce Vibes extension with a Salesforce DX project open. See [Install Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-extension-setup.html).
- Connect to a Salesforce org in VS Code. See [Change or Open Your Default Org](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/default-org.html).
- Ask your admin to enable the hosted MCP server in your org. See [Set Up Your Org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/setup/activate-mcp-servers.md).

## Enable a Hosted MCP Server

1. Open the Agentforce Vibes panel in VS Code.
2. Click the **Toolkit** tab.
3. Click **MCP Servers**.
4. Under the **Salesforce Platform** group, find the hosted MCP server your admin enabled.

5. Click the server to open its detail view.
6. Toggle the server on.
   A green **Connected** status and tool count confirms a successful connection. If the connection fails, see [Troubleshooting](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-troubleshooting.html).

## Configure Tool Permissions (Optional)

After connecting, use the MCP server details in Agentforce Vibes to select permissions for that server.

## Test the Connection

Test the connection using Agentforce Vibes' chat features. See [Test Your MCP Client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/testing/test-connection.md) for prompt examples.

## See Also

- [MCP Servers](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-mcp-servers.html)
- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers)
