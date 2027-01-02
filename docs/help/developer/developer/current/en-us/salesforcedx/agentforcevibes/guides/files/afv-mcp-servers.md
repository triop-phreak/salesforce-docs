---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b6baa15d60b7b82e973c72af2c7a2ca0792385f61d1b4a846697233ab4eb7f8
title: MCP Servers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-mcp-servers.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-mcp-servers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee3714c675108973bd2022ceeaca82ef1ba0c13d2ba0a20c62abc337bf253fb5
products:
  - Agentforce
---
# MCP Servers

Model Context Protocol (MCP) is the foundational technology that enables Agentforce Vibes' agentic capabilities. MCP provides a standardized interface for tool discovery, execution, and results integration between AI models and development tools.

MCP serves as a universal connector between the agent and your tools. Just as USB provides a standard way to connect devices to your computer, MCP provides a standard way for AI agents to connect with development tools and services.

## How MCP Works

When you interact with Agentforce Vibes, MCP handles the connection between your request and the tools that fulfill it:

1. **Tool Discovery**—the agent discovers available tools in your environment.
2. **Intelligent Selection**—when you make a request, the agent determines which tools it needs.
3. **Execution**—the agent runs the appropriate tools in the right sequence.
4. **Results Integration**—tool results combine into a coherent response.

## Manage MCP Servers

The Toolkit tab in the Agentforce Vibes panel displays all configured MCP servers, grouped by type. Each server shows its connection status and the number of available tools.

To access the MCP Servers panel:

1. Open the Agentforce Vibes panel.
2. Click the **Toolkit** tab.
3. Click **MCP Servers**.

The panel groups servers by type:

- **Salesforce Platform**—servers that connect to your Salesforce orgs (Salesforce DX, Salesforce API Context).
- **Local Process**—servers that run locally on your machine (GitHub, custom servers).

### Connection Status

Each server displays its current state:

- **Connected** (green)—server is functioning and shows the number of available tools.
- **Error** (red)—connection failed. The panel displays the error message (for example, "Authentication failed (HTTP 401). Try reconnecting your org.").

### Add a Server

To add a new MCP server:

1. Click **+ Add Server** in the MCP Servers panel.
2. Select a **Server Type** from the dropdown (for example, "Salesforce Platform").
3. Enter a **Name** for the server (for example, "Prod Org MCP").
4. Enter the **URL** for the server (for example, `https://your-instance.salesforce.com`).
5. Click **Add Server**.

To configure the server using JSON directly, click **Switch to JSON** in the top-right corner of the Add MCP Server form.

### Enable or Disable a Server

Click a server to open its detail view. Use the toggle in the top-right corner to enable or disable the server without removing its configuration.

## Salesforce Platform Servers

Salesforce Platform servers appear under the "Salesforce Platform" group in the MCP Servers panel. These servers connect to your Salesforce orgs and provide tools for development, metadata operations, and org management.

### Salesforce Hosted MCP Servers

Salesforce hosted MCP servers connect the agent to remote Salesforce capabilities without relying on local MCP services. They appear in the "Salesforce Platform" group alongside Salesforce DX.

**Prerequisites:** Your admin must enable hosted MCP servers in your org before they appear available. See [Create an External Client App](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.html) for admin setup instructions.

Available hosted servers include:

- **Salesforce API Context**—provides the agent with access to your org's metadata schema, object definitions, and API descriptions. Helps the agent generate more accurate code by understanding your org's specific configuration.
- **Metadata Experts** - provides the `execute_metadata_action` tool, which handles core business logic for registered metadata types.
- **Salesforce Headless 360** - provides the full breadth of Salesforce to any MCP-aware agent through a single connection.
- **Metadata Grounding** - provides metadata search and analysis to help you find, understand, and reuse existing components in your org when building new features.

## Third-Party and Custom MCP Servers

You can add MCP servers beyond the Salesforce-provided ones. Use the **+ Add Server** button for servers that support the standard MCP protocol, or add configuration directly to `mcp.json` for more control.

Adding configuration directly to the JSON file is recommended over marketplace installation. Marketplace installs depend on the LLM interpreting the server's GitHub README, which is nondeterministic and token-heavy.

## Considerations

- **Tool limit**—approximately 20 tools can run simultaneously. Select the tools that match your workflow and turn off servers you aren't using to reduce the tool burden.
- **Server dependencies**—MCP functionality depends on properly configured servers. Check connection status in the Toolkit panel if tools aren't responding.
- **Authentication errors**—if a server shows an authentication error (HTTP 401), try reconnecting your org through the Salesforce CLI or refreshing your credentials.
- **Admin enablement required**—Salesforce hosted MCP servers require your admin to enable them in the org before you can connect.

## See Also

- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers)
- [Create an External Client App](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.html)
