---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1ac5ea977ed3a5bbca62295557980aae7e9cfeaf86532247d4c874b83447e73
title: Connect a Third-Party MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-thirdparty-mcp.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-thirdparty-mcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4aecdb9a1d78fe1feed813d43513930f2681a690a119ca569ca9dde1dddab2b
products:
  - Agentforce
---
# Connect a Third-Party MCP Server

Agentforce Vibes supports remote MCP (Model Context Protocol) servers from third-party tools and services. When you connect a third-party MCP server, the agent can access data and resources from that service during a conversation.

**note:** Third-party MCP servers work in Desktop VS Code. Agentforce Vibes IDE doesn't support them.

## Prerequisites

- Agentforce Vibes installed and authenticated in Desktop VS Code. See [Install Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-extension-setup.md).
- An account with the third-party service. Each service handles its own authentication.

## Add a Third-Party MCP Server

You can add a third-party MCP server through the Toolkit panel or directly in your MCP configuration file.

### Add Through the Toolkit

1. Open the Agentforce Vibes panel and click the **Toolkit** tab.
2. Click **MCP Servers**.
3. Click **Add MCP Server**.
4. Set **Server Type** to **Remote**.
5. In the **Name** field, enter a name for the server.
6. In the **URL** field, enter the server's MCP endpoint URL.
7. Click **Add Server**.
8. Complete any authentication that the service requires. Some services open a browser window on the first connection.
9. After authentication, return to VS Code. Verify that the server shows a connected status in the MCP Servers list.

### Add Through the Configuration File

Add an entry to your MCP configuration file using this pattern:

```json
{
  "mcpServers": {
    "server-name": {
      "url": "https://your-service-endpoint/mcp"
    }
  }
}
```

Replace `server-name` with your server label and `https://your-service-endpoint/mcp` with the service's MCP endpoint URL. After you save the file, Agentforce Vibes picks up the new server automatically.

## Figma

The Figma MCP server gives the agent access to your Figma design files. When you build UI components in your org, the agent can reference your existing designs.

Figma offers a remote server and a desktop server. For the desktop server, which requires the Figma desktop app and a paid Dev or Full seat, see [Figma MCP Server](https://developers.figma.com/docs/figma-mcp-server/)

### Figma Prerequisites

A Figma account. The server uses Figma's OAuth flow to authenticate on the first connection.

### Connect the Figma MCP Server

Follow the steps in [Add Through the Toolkit](#add-through-the-toolkit) with these values:

- **Name:** `Figma` (or any label you prefer)
- **URL:** `https://mcp.figma.com/mcp`

A browser window opens to Figma's sign-in and consent page. Sign in and approve access. After you approve access, the server shows a connected status.

To add Figma directly in your configuration file instead:

```json
{
  "mcpServers": {
    "figma": {
      "url": "https://mcp.figma.com/mcp"
    }
  }
}
```

For more information, see the [Figma MCP Server Overview](https://developers.figma.com/docs/figma-mcp-server/) and the [Figma Remote Server Installation Guide](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/).

## Considerations

- **Authentication.** Each third-party service manages its own authentication. Some services, like Figma, open a browser window on the first connection for sign-in and consent. There are no API keys or OAuth blocks to configure in VS Code.
- **Desktop VS Code only.** Third-party MCP servers don't work in Agentforce Vibes IDE.

## See Also

- [Install Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-extension-setup.md).
- [Figma MCP Server Overview](https://developers.figma.com/docs/figma-mcp-server/).
- [Figma Remote Server Installation Guide](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/).
