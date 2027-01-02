---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cd7f07f0f2d00ef33be9779a31b21f2b7e45694cec85e7ee2f87d84c116e7b2
title: "Step 1: Configure an MCP Client"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/mcp-tool/meta-mcp-cursor-configuration.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-mcp-cursor-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb830642fa93aac34fab673055f7d90dc45e1a991d215aa2dcb8e90766d98705
products:
  - Salesforce Platform
---

# Step 1: Configure an MCP Client

Configure a client to connect to MCP servers hosted in your Salesforce org. In this quick start guide, we provide guidance on how to configure Agentforce Vibes, Cursor, and Claude.

## Configure Agentforce Vibes

The Agentforce Vibes extension is an AI-powered developer tool that's available as an easy-to-install Visual Studio Code extension.

1.  Install the [Agentforce Vibes VS Code Extension](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-setup.html)

2.  Create or open a project. See [Create Project](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/create-project.html).

3.  Open the Command Palette and run **SFDX: Authorize an Org** and log in with your Salesforce credentials.

4.  From the VS Code Activity Bar, click the Agentforce icon (![Graphic of Vibe Codey](https://developer.salesforce.com/media/api-metadata/vibecodey_icon.png)).

5.  To open the MCP Servers interface, click the icon (![Graphic of Servers](https://developer.salesforce.com/media/api-metadata/server.png)) in the Agentforce panel.

6.  In VSCode, in the Agentforce panel, click the **Configure** tab and turn on the Salesforce API Context Server.

Agentforce attempts to connect to the server and display the connection status. Verify the connection using the status indicators. For more details, review the Managed Connected Servers, or the Troubleshoot Connection Issues sections in [Connect to Remote MCP Servers](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/devagent-mcpservers.html) in the Agentforce Vibes Extension Guide.

## Configure Cursor in Developer Mode

Cursor is an AI-driven coding editor that supports MCP.

1.  Select **Cursor** | **Settings** | **Cursor Settings** | **MCP**

2.  Click **New MCP Server**.

    This creates a file called `mcp.json`.

3.  Replace the contents of `mcp.json` file with this code.

    

    ```xml

          {
        "mcpServers": {
            "salesforce-api-context": {
                "command": "npx",
                "args": [
                    "-y",
                    "mcp-remote@0.1.18",
                    "https://api.salesforce.com/platform/mcp/v1-beta.2/platform/salesforce-api-context",
                    "8080",
                    "--static-oauth-client-info",
                    "{\"client_id\":\"YOUR_CONSUMER_KEY\",\"client_secret\":\"\"}"
                ]
            }
        }
    }

    ```

4.  Replace placeholder values in the `mcp.json` file.


    1.  Replace YOUR_CONSUMER_KEY with the consumer key that you saved from your external client app setup.

        **note:** The client_secret is an empty string. Leave this string blank.

    2.  If you're connecting to a scratch or sandbox org, change the URL to `https://api.salesforce.com/platform/mcp/v1-beta.2/sandbox/platform/salesforce-api-context`.

You can now test the client's connection to the MCP server.

1.  From Cursor, select **Settings**, and then select **Cursor Settings**.
2.  From the Cursor Settings page, select **MCP & Integrations**.
3.  In the MCP Tools section, locate `salesforce_api_context`. Confirm that `get_metadata_api_context` is enabled.

## Configure Claude Desktop in Developer Mode

Claude is an AI assistant that you configure to connect to Salesforce Hosted MCP Servers. Configure Claude using a special Claude Desktop Extensions file.

1.  Download `salesforce-hosted-mcp-servers.mcpb`from this [GitHub repository](https://github.com/forcedotcom/mcp-hosted). This is the extension file for Salesforce Hosted MCP Servers.

2.  Double-click the `salesforce-hosted-mcp-servers.mcpb` file. The Claude desktop client opens and shows the Salesforce extension.

3.  Click **Install**.

4.  In Server Name, enter `platform/salesforce-api-context`.

5.  In Consumer Key, paste the consumer key that you saved from the external client app, then click **Save**.

    A toggle to enable the extension appears.

6.  Enable the extension using the toggle.

    If you encounter an error, quit and restart Claude.

You can now test the client's connection to the MCP server.

**See Also**

- [_Salesforce Help:_ Configure Claude with Connectors](https://help.salesforce.com/s/articleView?id=platform.claude_with_connectors.htm)
